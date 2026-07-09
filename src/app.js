(function () {
  const app = document.getElementById("app");
  const data = window.RegInsightData || {};
  const storageKey = "reginsight-demo-state";

  const defaultState = {
    route: "home",
    activeSessionId: null,
    selectedGapId: "GAP-006",
    selectedClauseId: "R-001",
    penaltyFilter: null,
    activeEvidenceTab: "process",
    skillRunStarted: false,
    completedSkillCount: 0,
    selectedPenaltyDimension: "时间",
    selectedPenaltyCaseId: null,
    previewArtifactId: null,
    generatedDraft: "",
    expandedSkillIds: [],
    selectedRegulationId: "REG-2026-001",
    selectedRegulationClauseId: "R-001",
    regulationAnswer: "",
    selectedPolicyId: "POL-001",
    selectedPolicyClauseId: "POL-001-2.4",
    policyAnswer: "",
    penaltyAnswer: "",
    gapAnswer: "",
    selectedTaskId: "TASK-002",
    taskPhaseFilter: "全部",
    taskAnswer: "",
    artifactTypeFilter: "全部",
    artifactAnswer: "",
    historyCollapsed: false,
    selectedModel: "GPT-4.1",
    dispatchedTasks: [],
    generatedPackage: false,
    selectedDeliveryItemId: "PKG-REPORT",
    lastActionNotice: "",
    currentPrompt: "",
    conversationPhase: "idle",
    conversationStepIndex: 0,
    conversationOutputStage: 0
  };

  const state = { ...defaultState };
  let conversationTimers = [];

  const icons = {
    "file-search": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><circle cx="11" cy="14" r="3"/><path d="m13.5 16.5 2 2"/></svg>`,
    "book-open": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z"/></svg>`,
    scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/></svg>`,
    "git-compare": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/></svg>`,
    workflow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="8" height="8" x="3" y="3" rx="2"/><rect width="8" height="8" x="13" y="13" rx="2"/><path d="M11 7h4a2 2 0 0 1 2 2v4"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/></svg>`,
    "file-text": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></svg>`,
    "arrow-left": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, (char) => {
      switch (char) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        default:
          return char;
      }
    });
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function loadState() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
      Object.assign(state, defaultState, stored);
    } catch {
      Object.assign(state, defaultState);
      saveState();
    }
  }

  function resetDemoState(overrides = {}) {
    Object.assign(state, defaultState, {
      activeSessionId: "SESSION-DEMO-001",
      selectedPenaltyCaseId: getPenaltyByTag(null)?.id || null
    }, overrides);
    saveState();
  }

  function scrollPageTop() {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }

  function setRoute(route, options = {}) {
    if (route !== "conversation") {
      clearConversationTimers();
    }
    state.route = route;
    Object.assign(state, options);
    if (route === "penalties" && !state.selectedPenaltyCaseId) {
      state.selectedPenaltyCaseId = getPenaltyByTag(state.penaltyFilter)?.id || data.penalties?.[0]?.id || null;
    }
    if (route === "regulations") {
      const regulation = getSelectedRegulation();
      state.selectedRegulationClauseId = regulation?.clauses?.some((clause) => clause.id === state.selectedRegulationClauseId)
        ? state.selectedRegulationClauseId
        : regulation?.clauses?.[0]?.id || null;
    }
    if (route === "regulation-detail") {
      const regulation = getSelectedRegulation();
      state.selectedRegulationClauseId = regulation?.clauses?.some((clause) => clause.id === state.selectedRegulationClauseId)
        ? state.selectedRegulationClauseId
        : regulation?.clauses?.[0]?.id || null;
    }
    if (route === "policies") {
      const policy = getSelectedPolicy();
      state.selectedPolicyClauseId = policy?.clauses?.some((clause) => clause.id === state.selectedPolicyClauseId)
        ? state.selectedPolicyClauseId
        : policy?.clauses?.[0]?.id || null;
      state.policyAnswer = state.policyAnswer || buildPolicyAnswer("");
    }
    if (route === "tasks") {
      state.taskAnswer = state.taskAnswer || buildTaskAnswer("");
    }
    if (route === "artifacts") {
      state.artifactAnswer = state.artifactAnswer || buildArtifactAnswer("");
    }
    saveState();
    render();
    scrollPageTop();
  }

  function toggleExpandedSkill(skillId) {
    const expanded = new Set(state.expandedSkillIds || []);
    if (expanded.has(skillId)) {
      expanded.delete(skillId);
    } else {
      expanded.add(skillId);
    }
    state.expandedSkillIds = Array.from(expanded);
    saveState();
    render();
  }

  function getSelectedGap() {
    return data.gaps.find((gap) => gap.id === state.selectedGapId) || data.gaps[0];
  }

  function getMappingsForClause(clauseId) {
    return data.mappings.filter((mapping) => mapping.regulationClause === clauseId);
  }

  function getVisibleMappings() {
    return state.selectedClauseId ? getMappingsForClause(state.selectedClauseId) : data.mappings;
  }

  function getPenaltyByTag(tag) {
    if (!tag) return data.penalties?.[0] || null;
    return data.penalties.find((item) => item.tags.includes(tag)) || data.penalties?.[0] || null;
  }

  function getSelectedPenaltyCase(filtered) {
    return filtered.find((item) => item.id === state.selectedPenaltyCaseId) || filtered[0] || null;
  }

  function getSelectedArtifact() {
    return data.artifacts.find((item) => item.id === state.previewArtifactId) || null;
  }

  function getSelectedRegulation() {
    return data.regulations.find((item) => item.id === state.selectedRegulationId) || data.regulations[0];
  }

  function getSelectedRegulationClause() {
    const regulation = getSelectedRegulation();
    return regulation?.clauses?.find((item) => item.id === state.selectedRegulationClauseId) || regulation?.clauses?.[0] || data.obligations?.[0];
  }

  function getSelectedPolicy() {
    return data.policies.find((item) => item.id === state.selectedPolicyId) || data.policies[0];
  }

  function getSelectedPolicyClause() {
    const policy = getSelectedPolicy();
    return policy?.clauses?.find((item) => item.id === state.selectedPolicyClauseId) || policy?.clauses?.[0] || null;
  }

  function getSelectedTask() {
    return getAllTasks().find((item) => item.id === state.selectedTaskId) || getAllTasks()[0] || null;
  }

  function getAllRegulationClauses() {
    return (data.regulations || []).flatMap((regulation) =>
      (regulation.clauses || []).map((clause) => ({ ...clause, regulationTitle: regulation.title, regulationId: regulation.id }))
    );
  }

  function includesQuery(item, query) {
    const text = JSON.stringify(item || "");
    return text.toLowerCase().includes(String(query || "").trim().toLowerCase());
  }

  function formatTags(tags) {
    return (tags || []).map((tag) => `<span class="badge">${tag}</span>`).join(" ");
  }

  function buildRegulationAnswer(query) {
    const regulation = getSelectedRegulation();
    const clause = getSelectedRegulationClause();
    const matches = query
      ? getAllRegulationClauses().filter((item) => includesQuery(item, query)).slice(0, 3)
      : [clause].filter(Boolean);
    const visibleMatches = matches.length ? matches : [clause].filter(Boolean);

    return `
      <strong>外规解读结果</strong>
      <p>已基于“${escapeHtml(query || clause?.title || regulation.title)}”定位到 ${visibleMatches.length} 条相关条款。</p>
      ${visibleMatches
        .map(
          (item) => `
            <div class="answer-block">
              <b>${item.id} · ${item.title}</b>
              <p>${item.interpretation || item.requirement || item.text}</p>
              <small>${item.riskSignal || "建议进入制度映射，确认内规覆盖情况。"}</small>
            </div>
          `
        )
        .join("")}
    `;
  }

  function buildPolicyAnswer(query) {
    const policies = data.policies || [];
    const clauses = policies.flatMap((policy) =>
      (policy.clauses || []).map((clause) => ({ ...clause, policyTitle: policy.title, policyId: policy.id }))
    );
    const matches = query ? clauses.filter((item) => includesQuery(item, query)).slice(0, 3) : [getSelectedPolicyClause()].filter(Boolean);
    const visibleMatches = matches.length ? matches : [getSelectedPolicyClause()].filter(Boolean);

    return `
      <strong>制度查询结果</strong>
      <p>已定位 ${visibleMatches.length} 条制度条款，优先看覆盖率低、Gap 明确的条款。</p>
      ${visibleMatches
        .map(
          (item) => `
            <div class="answer-block">
              <b>${item.policyTitle || getSelectedPolicy().title} · ${item.title}</b>
              <p>${item.gap}</p>
              <small>建议动作：${item.nextAction}</small>
            </div>
          `
        )
        .join("")}
    `;
  }

  function buildPenaltyAnswer(query) {
    const activeTag = state.penaltyFilter || "操作留痕";
    const matches = data.penalties
      .filter((item) => includesQuery(item, query || activeTag) || item.tags.includes(activeTag))
      .slice(0, 3);
    return `
      <strong>处罚分析结果</strong>
      <p>当前问题聚焦在 ${activeTag}。样例库中相关案例显示，制度文字、系统控制和证据归档需要一起整改。</p>
      ${matches
        .map(
          (item) => `
            <div class="answer-block">
              <b>${item.id} · ${item.violation}</b>
              <p>${item.details}</p>
              <small>启示：${item.insight}</small>
            </div>
          `
        )
        .join("")}
    `;
  }

  function buildGapAnswer(query) {
    const matches = data.gaps.filter((item) => includesQuery(item, query || item.primaryPenaltyTag)).slice(0, 3);
    const visibleMatches = matches.length ? matches : [getSelectedGap()];
    return `
      <strong>Gap 问答结果</strong>
      <p>当前建议按风险等级、处罚关联度和整改可落地性排序。</p>
      ${visibleMatches
        .map(
          (item) => `
            <div class="answer-block">
              <b>${item.id} · ${item.title}</b>
              <p>${item.description}</p>
              <small>整改建议：${item.remediation}</small>
            </div>
          `
        )
        .join("")}
    `;
  }

  function buildTaskAnswer(query) {
    const tasks = getAllTasks();
    const matches = query ? tasks.filter((item) => includesQuery(item, query)).slice(0, 3) : tasks.filter((item) => item.status !== "已完成").slice(0, 3);
    return `
      <strong>任务助手建议</strong>
      <p>建议先推进高优先级、跨部门依赖强、能支撑演示闭环的任务。</p>
      ${matches
        .map(
          (item) => `
            <div class="answer-block">
              <b>${item.id} · ${item.title}</b>
              <p>${item.output}</p>
              <small>下一步：${item.nextAction}</small>
            </div>
          `
        )
        .join("")}
    `;
  }

  function buildArtifactAnswer(query) {
    const artifacts = data.artifacts || [];
    const matches = query ? artifacts.filter((item) => includesQuery(item, query)).slice(0, 3) : artifacts.slice(0, 3);
    return `
      <strong>交付物推荐</strong>
      <p>成交演示建议先展示管理层摘要、Gap 报告和处罚启示简报，再进入制度修订草案。</p>
      ${matches
        .map(
          (item) => `
            <div class="answer-block">
              <b>${item.title}</b>
              <p>${item.previewContent}</p>
              <small>${item.type} · ${item.status}</small>
            </div>
          `
        )
        .join("")}
    `;
  }

  function riskClass(risk) {
    if (risk === "高") return "high";
    if (risk === "中") return "medium";
    return "low";
  }

  function renderMetric(label, value) {
    return `<article class="metric-card"><strong>${value}</strong><span>${label}</span></article>`;
  }

  function getLoop() {
    return data.loop || {
      businessDomain: "银行托管业务",
      currentRegulation: "商业银行资产托管业务监管要求",
      policyScope: "4 份核心制度",
      highRiskGapIds: ["GAP-006", "GAP-009"],
      penaltyThemes: ["操作留痕", "资产隔离", "证据留存"],
      deliveryGoal: "整改建议方案和报告包",
      stages: []
    };
  }

  function getAllTasks() {
    return [...(data.tasks || []), ...(state.dispatchedTasks || [])];
  }

  function getDeliveryItems() {
    const packageItems = data.deliveryPackage?.items || [];
    const artifactItems = (data.artifacts || []).map((artifact) => ({
      id: artifact.id,
      title: artifact.title,
      type: artifact.type,
      source: "历史交付物",
      reviewStatus: artifact.status,
      preview: artifact.previewContent,
      downloadName: artifact.downloadName
    }));
    return [...packageItems, ...artifactItems];
  }

  function getSelectedDeliveryItem() {
    return getDeliveryItems().find((item) => item.id === state.selectedDeliveryItemId) || getDeliveryItems()[0] || null;
  }

  function renderLoopRibbon(activeRoute = state.route) {
    const stages = getLoop().stages || [];
    if (!stages.length) return "";
    return `
      <section class="loop-ribbon" aria-label="监管内化闭环">
        ${stages
          .map((stage, index) => {
            const active = stage.route === activeRoute || (activeRoute === "workspace" && index === 0);
            const complete = ["已完成", "进行中"].includes(stage.status);
            return `
              <button class="loop-step ${active ? "active" : ""} ${complete ? "complete" : ""}" data-route="${stage.route}">
                <span>${index + 1}</span>
                <strong>${stage.label}</strong>
                <small>${stage.status}</small>
              </button>
            `;
          })
          .join("")}
      </section>
    `;
  }

  function renderContextStrip() {
    const loop = getLoop();
    return `
      <section class="context-strip">
        <article><span>当前外规</span><strong>${loop.currentRegulation}</strong></article>
        <article><span>业务域</span><strong>${loop.businessDomain}</strong></article>
        <article><span>制度范围</span><strong>${loop.policyScope}</strong></article>
        <article><span>高风险 Gap</span><strong>${(loop.highRiskGapIds || []).join("、")}</strong></article>
        <article><span>交付目标</span><strong>${loop.deliveryGoal}</strong></article>
      </section>
    `;
  }

  function renderModelSelector() {
    const models = data.models || ["GPT-4.1"];
    return `
      <label class="model-select">
        <span>模型</span>
        <select data-model-select>
          ${models.map((model) => `<option value="${model}" ${model === state.selectedModel ? "selected" : ""}>${model}</option>`).join("")}
        </select>
      </label>
    `;
  }

  function buildDispatchedTask(gap) {
    return {
      id: `TASK-${gap.id}`,
      title: `${gap.title}整改闭环任务`,
      phase: "整改落地",
      owner: gap.id === "GAP-009" ? "信息科技部" : "托管业务部",
      status: "待确认",
      dueDate: gap.risk === "高" ? "2026-08-01" : "2026-12-31",
      progress: 12,
      priority: gap.risk,
      output: `围绕 ${gap.id} ${gap.title} 生成制度、流程、系统、控制点四维整改动作。`,
      nextAction: "确认责任部门、截止时间和验收标准后进入整改执行。",
      gapId: gap.id
    };
  }

  function dispatchGapTask(gapId = state.selectedGapId) {
    const gap = data.gaps.find((item) => item.id === gapId) || getSelectedGap();
    if (!gap) return;
    const exists = (state.dispatchedTasks || []).some((task) => task.gapId === gap.id);
    if (!exists) {
      state.dispatchedTasks = [...(state.dispatchedTasks || []), buildDispatchedTask(gap)];
    }
    state.selectedTaskId = `TASK-${gap.id}`;
    state.taskPhaseFilter = "整改落地";
    state.lastActionNotice = `已派发 ${gap.id} 整改任务，责任部门待确认。`;
    saveState();
    setRoute("tasks");
  }

  function generateDeliveryPackage() {
    state.generatedPackage = true;
    state.selectedDeliveryItemId = "PKG-REPORT";
    state.lastActionNotice = "已生成整改交付包，包含报告、矩阵、责任分解表、制度草案和处罚启示简报。";
    saveState();
    setRoute("artifacts");
  }

  function renderActionNotice() {
    if (!state.lastActionNotice) return "";
    return `<div class="action-notice">${state.lastActionNotice}</div>`;
  }

  function clearConversationTimers() {
    conversationTimers.forEach((timer) => window.clearTimeout(timer));
    conversationTimers = [];
  }

  function startConversation(prompt) {
    clearConversationTimers();
    state.route = "conversation";
    state.currentPrompt = String(prompt || data.demoPrompt || "").trim() || data.demoPrompt;
    state.activeSessionId = "SESSION-DEMO-001";
    state.skillRunStarted = true;
    state.completedSkillCount = data.skills?.length || 5;
    state.conversationPhase = "running";
    state.conversationStepIndex = 1;
    state.conversationOutputStage = 0;
    state.lastActionNotice = "";
    saveState();
    render();
    scrollPageTop();
    scheduleConversationRun();
  }

  function getConversationRunSteps(prompt) {
    const regulation = getSelectedRegulation();
    const selectedGap = getSelectedGap();
    return [
      {
        title: "理解任务意图",
        tool: "Intent Router",
        statusText: "规划分析路径",
        detail: `识别到问题聚焦“${escapeHtml(prompt)}”，需要同时调用外规、制度、处罚和 Gap 分析模块。`,
        evidence: "生成监管内化闭环计划：外规识别 → 制度对标 → Gap 分析 → 整改建议 → 交付输出。"
      },
      {
        title: "检索并定位外规",
        tool: "外规中心",
        statusText: "检索监管文件",
        detail: `命中《${escapeHtml(regulation?.title || "商业银行资产托管业务监管要求")}》，发布机构为${escapeHtml(regulation?.issuer || "监管机构")}。`,
        evidence: "抽取资产隔离、关联交易、系统留痕、外包接口和整改闭环等监管主题。"
      },
      {
        title: "逐条拆解监管义务",
        tool: "监管解读 Skill",
        statusText: "五维拆解",
        detail: "按监管意图、监管要求、适用对象、操作要求、检查重点拆解条款。",
        evidence: "识别 12 项监管义务，关键动作包括建立、监测、保存、整改、报送。"
      },
      {
        title: "匹配内部制度",
        tool: "内部制度中心",
        statusText: "语义映射",
        detail: "对照托管业务管理办法、关联交易细则、系统操作规程和整改闭环制度。",
        evidence: "形成 9 条外规-内规映射，低置信度项集中在系统留痕和异常复核。"
      },
      {
        title: "联动监管处罚案例",
        tool: "监管处罚模块",
        statusText: "风险校准",
        detail: "检索近三年托管相关处罚案例，提取操作留痕、资产隔离、证据留存标签。",
        evidence: "处罚启示显示系统留痕不足、资产隔离不到位会显著抬高整改优先级。"
      },
      {
        title: "生成整改与交付建议",
        tool: "交付中心",
        statusText: "组织输出",
        detail: `围绕 ${escapeHtml(selectedGap?.id || "高风险 Gap")} 生成整改建议、任务闭环和报告包结构。`,
        evidence: "输出监管影响摘要、高风险 Gap、责任任务、制度修订草案和管理层报告要点。"
      }
    ];
  }

  function getConversationOutputBlocks() {
    return [
      {
        title: "监管影响判断",
        body: "本次监管要求将托管业务从文本制度约束推进到流程控制、系统留痕和证据闭环。对现行制度影响最大的领域是资产隔离、异常交易复核、关键操作日志保存和外包接口管理。",
        meta: "来源：外规中心 / 监管解读 Skill"
      },
      {
        title: "高风险 Gap",
        body: "识别出 GAP-006 适用范围不足、GAP-009 系统留痕证据不完整两项高风险 Gap。二者均与近三年处罚案例中的资产隔离、操作留痕标签高度相关。",
        meta: "来源：差异分析 / 监管处罚"
      },
      {
        title: "整改优先级",
        body: "建议先处理系统留痕和资产隔离相关缺口：补充日志保存期限至不少于 10 年，新增异常处理记录、接口调用台账、月度抽检和整改验证台账。",
        meta: "来源：整改落地 Skill"
      },
      {
        title: "可交付结果",
        body: "可直接生成外规-内规映射矩阵、Gap 分析报告、整改行动清单、责任分解表、制度修订条款草案和管理层摘要，用于形成监管内化闭环。",
        meta: "来源：交付物中心"
      }
    ];
  }

  function getConversationThoughtLines(prompt) {
    const regulation = getSelectedRegulation();
    return [
      {
        kind: "任务理解",
        text: `用户不是在问单点查询，而是在问“${escapeHtml(prompt)}”背后的监管影响、制度缺口和整改优先级。`,
        source: "Intent Router"
      },
      {
        kind: "任务拆解",
        text: "需要拆成四个子问题：监管文件说了什么、我行制度覆盖多少、处罚案例提示什么、最后能交付什么。",
        source: "Planner"
      },
      {
        kind: "检索判断",
        text: `优先锁定《${escapeHtml(regulation?.title || "商业银行资产托管业务监管要求")}》，因为它同时命中托管业务、资产隔离和系统留痕主题。`,
        source: "外规中心"
      },
      {
        kind: "义务抽取",
        text: "把条款拆成监管意图、监管要求、适用对象、操作要求、检查重点，避免只做摘要而漏掉可执行义务。",
        source: "监管解读 Skill"
      },
      {
        kind: "证据交叉",
        text: "外规中的日志保存、异常处理、资产隔离要求，需要同时和制度条款、处罚标签交叉验证。",
        source: "Evidence Router"
      },
      {
        kind: "差异判断",
        text: "制度已覆盖部分原则性要求，但系统日志保存期限和异常复核证据不足，不能直接判定为完全满足。",
        source: "差异分析"
      },
      {
        kind: "风险排序",
        text: "处罚案例中高频出现“操作留痕不足”和“资产隔离不到位”，因此这两类 Gap 的整改优先级更高。",
        source: "监管处罚模块"
      },
      {
        kind: "取舍说明",
        text: "先输出可闭环的整改动作，而不是泛泛列风险；每个建议必须能落到制度、流程、系统或控制点。",
        source: "整改落地 Skill"
      },
      {
        kind: "自检",
        text: "检查结论是否同时具备外规依据、内规映射、处罚启示和交付动作；证据不足的部分标记人工复核。",
        source: "Review Gate"
      },
      {
        kind: "输出组织",
        text: "最终按“监管影响判断 → 高风险 Gap → 整改优先级 → 可交付结果”的顺序生成，便于演示和落地。",
        source: "交付中心"
      }
    ];
  }

  function getReasoningTraceCards() {
    return [
      {
        title: "1. 问题拆解",
        body: "把一个自然语言问题拆成外规识别、义务解读、制度匹配、处罚校准和整改交付五段任务。"
      },
      {
        title: "2. 证据交叉",
        body: "同一结论必须同时看到监管条款、内部制度条款和处罚案例标签，避免只凭单一文本判断。"
      },
      {
        title: "3. 风险排序",
        body: "优先处理处罚高频、证据链不足、跨部门依赖强的 Gap，例如系统留痕和资产隔离。"
      },
      {
        title: "4. 输出自检",
        body: "检查每条建议是否能落到责任部门、整改动作、验收证据和可生成交付物。"
      }
    ];
  }

  function scheduleConversationRun() {
    clearConversationTimers();
    const steps = getConversationRunSteps(state.currentPrompt || data.demoPrompt);
    const outputs = getConversationOutputBlocks();
    const stepDelay = 720;
    const outputDelay = 620;

    for (let index = 2; index <= steps.length; index += 1) {
      conversationTimers.push(
        window.setTimeout(() => {
          if (state.route !== "conversation") return;
          state.conversationStepIndex = index;
          state.conversationPhase = "running";
          saveState();
          render();
          scrollConversationToLatest();
        }, stepDelay * (index - 1))
      );
    }

    conversationTimers.push(
      window.setTimeout(() => {
        if (state.route !== "conversation") return;
        state.conversationStepIndex = steps.length;
        state.conversationPhase = "drafting";
        saveState();
        render();
        scrollConversationToLatest();
      }, stepDelay * steps.length)
    );

    outputs.forEach((_, index) => {
      conversationTimers.push(
        window.setTimeout(() => {
          if (state.route !== "conversation") return;
          state.conversationOutputStage = index + 1;
          state.conversationPhase = index + 1 >= outputs.length ? "completed" : "drafting";
          saveState();
          render();
          scrollConversationToLatest();
        }, stepDelay * steps.length + outputDelay * (index + 1))
      );
    });
  }

  function scrollConversationToLatest() {
    requestAnimationFrame(() => {
      const target =
        (state.conversationOutputStage || 0) > 0
          ? app.querySelector(".output-row")
          : app.querySelector(".thinking-console") || app.querySelector(".reasoning-panel");
      target?.scrollIntoView({ block: "start", behavior: "auto" });
    });
  }

  function renderComposerQuestion(question) {
    const input = app.querySelector(".composer-input");
    if (input) input.value = question;
  }

  function buildGeneratedDraft() {
    const gap = getSelectedGap();
    return [
      "制度修订条款草案（演示生成）",
      "",
      "一、适用范围补充",
      `围绕 ${gap.id} ${gap.title}，补充托管业务、运营、科技与合规协同要求，明确责任部门与留痕义务。`,
      "",
      "二、控制动作补充",
      "对关键操作、异常交易复核、接口调用和日志保存期限建立标准化控制动作与抽检频率。",
      "",
      "三、证据要求",
      `结合 ${gap.primaryPenaltyTag} 相关处罚案例，补充审批记录、抽检结果与整改验证归档要求。`,
      "",
      "备注：以上为演示生成内容，正式使用前需经人工复核。"
    ].join("\n");
  }

  function ensureClauseSelection() {
    if (state.selectedClauseId && getMappingsForClause(state.selectedClauseId).length) return;
    const firstMapping = data.mappings[0];
    state.selectedClauseId = firstMapping?.regulationClause || data.obligations?.[0]?.id || null;
    state.selectedGapId = firstMapping?.gapId || data.gaps?.[0]?.id || null;
  }

  function simulateSkillRun() {
    if (state.skillRunStarted) return;
    state.skillRunStarted = true;
    state.completedSkillCount = 0;
    saveState();
    (data.skills || []).forEach((skill, index) => {
      setTimeout(() => {
        state.completedSkillCount = Math.max(state.completedSkillCount || 0, index + 1);
        saveState();
        if (state.route === "workspace") render();
      }, 380 * (index + 1));
    });
  }

  function downloadArtifact(id) {
    const artifact = data.artifacts.find((item) => item.id === id);
    const deliveryItem = getDeliveryItems().find((item) => item.id === id);
    const item = artifact || deliveryItem;
    if (!item) return;
    const title = item.title;
    const preview = artifact?.previewContent || deliveryItem?.preview || "";
    const generatedPrefix = state.generatedPackage && id.startsWith("PKG-") ? "已生成交付包内容\n\n" : "";
    const content = `# ${title}\n\n${generatedPrefix}${preview}\n\n本文件由 RegInsight Agent 演示数据生成，需经人工复核后使用。`;
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = item.downloadName || `${id}-${title}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function downloadLegacyArtifact(id) {
    const artifact = data.artifacts.find((item) => item.id === id);
    if (!artifact) return;
    const content = `# ${artifact.title}\n\n${artifact.previewContent}\n\n本文件由 RegInsight Agent 演示数据生成，需经人工复核后使用。`;
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = artifact.downloadName;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function previewArtifact(id) {
    state.previewArtifactId = id;
    saveState();
    render();
  }

  function closePreview() {
    state.previewArtifactId = null;
    saveState();
    render();
  }

  function selectClause(clauseId) {
    state.selectedClauseId = clauseId;
    const firstMapping = getMappingsForClause(clauseId)[0];
    if (firstMapping) {
      state.selectedGapId = firstMapping.gapId;
    }
    saveState();
    render();
  }

  function openGap(gapId, clauseId) {
    state.route = "gap";
    state.selectedGapId = gapId;
    if (clauseId) {
      state.selectedClauseId = clauseId;
    }
    saveState();
    render();
  }

  function openPenaltyContextFromGap(gap) {
    const firstCase = getPenaltyByTag(gap.primaryPenaltyTag);
    setRoute("penalties", {
      penaltyFilter: gap.primaryPenaltyTag,
      selectedPenaltyCaseId: firstCase?.id || null
    });
  }

  function generateDraftAndRoute() {
    state.generatedDraft = buildGeneratedDraft();
    state.previewArtifactId = null;
    state.selectedDeliveryItemId = "PKG-DRAFT";
    state.lastActionNotice = "已生成制度修订条款草案，可进入交付中心加入整改交付包。";
    saveState();
    setRoute("artifacts");
  }

  function renderEvidenceContent() {
    if (state.activeEvidenceTab === "citations") {
      return `
        <article class="evidence-card"><strong>R-003 外规条款</strong><p>托管业务系统应保留关键操作日志、授权记录和异常处理记录。</p></article>
        <article class="evidence-card"><strong>POL-003 内规条款</strong><p>《托管业务数据安全与系统操作规程》第 4.2 条。</p></article>
        <article class="evidence-card"><strong>PEN-2025-018 处罚案例</strong><p>内控管理不到位、系统留痕不足，处罚金额 180 万元。</p></article>
      `;
    }

    if (state.activeEvidenceTab === "artifacts") {
      return data.artifacts
        .map(
          (artifact) => `
            <article class="evidence-card">
              <strong>${artifact.title}</strong>
              <p>${artifact.type} · ${artifact.status}</p>
              <div class="inline-actions">
                <button class="pill-button" data-preview="${artifact.id}">预览</button>
                <button class="pill-button" data-download="${artifact.id}">下载</button>
              </div>
            </article>
          `
        )
        .join("");
    }

    if (state.activeEvidenceTab === "context") {
      return `
        <article class="evidence-card"><strong>业务域</strong><p>银行托管业务</p></article>
        <article class="evidence-card"><strong>当前外规</strong><p>商业银行资产托管业务监管要求</p></article>
        <article class="evidence-card"><strong>内部制度</strong><p>3 份核心制度</p></article>
        <article class="evidence-card"><strong>处罚样例库</strong><p>${data.penaltySummary.totalCases} 条样例案例 · 演示数据</p></article>
      `;
    }

    return data.skills
      .map(
        (skill, index) => `
          <article class="evidence-card">
            <strong>${index + 1}. ${skill.title}</strong>
            <p>${index < (state.completedSkillCount || 0) ? skill.summary : "等待执行..."}</p>
          </article>
        `
      )
      .join("");
  }

  function renderPreviewPanel() {
    const artifact = getSelectedArtifact();
    if (!artifact) return "";
    const previewBody = artifact.id === "ART-005" && state.generatedDraft ? state.generatedDraft : artifact.previewContent;
    return `
      <section class="preview-panel preview-modal" role="dialog" aria-modal="true">
        <div class="preview-card">
          <div class="preview-head">
            <div>
              <strong>${artifact.title}</strong>
              <p>${artifact.type} · 预览内容不触发下载</p>
            </div>
            <button class="pill-button" data-close-preview="true">关闭</button>
          </div>
          <pre class="preview-body">${escapeHtml(previewBody)}</pre>
          <div class="inline-actions">
            <button class="pill-button" data-download="${artifact.id}">下载</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderHome() {
    const modules = Array.isArray(data.modules) ? data.modules : [];
    const recommendedQuestions = Array.isArray(data.recommendedQuestions) ? data.recommendedQuestions : [];

    app.innerHTML = `
      <section class="home-page ${state.historyCollapsed ? "history-collapsed" : ""}">
        <aside class="history-rail">
          <div class="history-head">
            <strong>历史对话</strong>
            <button class="icon-button compact" type="button" data-toggle-history aria-label="收起历史">‹</button>
          </div>
          <button class="pill-button new-session" data-start-demo="true">新建分析</button>
          <input class="history-search" placeholder="搜索历史会话" />
          ${(data.historyGroups || [])
            .map(
              (group) => `
                <section class="history-group">
                  <p>${group.label}</p>
                  ${group.items
                    .map((item, index) => `<button class="session-item ${index === 0 && group.label === "今天" ? "active" : ""}" data-start-demo="true">${item}</button>`)
                    .join("")}
                </section>
              `
            )
            .join("")}
        </aside>
        <button class="history-peek ${state.historyCollapsed ? "show" : ""}" type="button" data-toggle-history aria-label="展开历史">历史</button>
        <nav class="top-nav">
          <div class="brand-lockup"><span class="brand-dot"></span>RegInsight Agent · 监管内化智能体平台</div>
          <div class="nav-actions">
            <button class="pill-button" data-start-demo="true">演示模式</button>
            <button class="pill-button" data-action="upload">上传材料</button>
            <button class="pill-button" data-route="tasks">任务中心</button>
          </div>
        </nav>
        <section class="home-hero">
          <div class="hero-badge">${icons.shield}</div>
          <h1 class="home-title">开始监管内化分析</h1>
          <p class="home-subtitle">从外规识别、制度映射到差异分析与整改落地，一次对话完成监管内化闭环。</p>
        </section>
        <section class="module-grid" aria-label="业务模块">
          ${modules
            .map(
              (module) => `
                <button class="module-card" data-route="${module.route}">
                  <span class="icon-chip tint-${module.tint}">${icons[module.icon]}</span>
                  <span>
                    <h2 class="module-title">${module.title}</h2>
                    <p class="module-desc">${module.description}</p>
                  </span>
                </button>
              `
            )
            .join("")}
        </section>
        <section class="recommendations">
          ${recommendedQuestions
            .map((question) => `<button class="question-chip" data-question="${question}">${question}</button>`)
            .join("")}
        </section>
        <form class="agent-composer" data-composer>
          <button class="icon-button" type="button" data-action="upload" aria-label="上传材料">${icons.plus}</button>
          ${renderModelSelector()}
          <input class="composer-input" name="prompt" placeholder="输入监管文件、制度名称或业务问题…" value="${escapeHtml(data.demoPrompt || "")}" />
          <button class="send-button" type="submit" aria-label="发送">${icons.send}</button>
        </form>
      </section>
    `;
  }

  function renderConversation() {
    const prompt = state.currentPrompt || data.demoPrompt;
    const reasoningSteps = getConversationRunSteps(prompt);
    const outputBlocks = getConversationOutputBlocks(prompt);
    const thoughtLines = getConversationThoughtLines(prompt);
    const traceCards = getReasoningTraceCards();
    const completedSteps = Math.min(Math.max(state.conversationStepIndex || 0, 1), reasoningSteps.length);
    const outputStage = Math.min(state.conversationOutputStage || 0, outputBlocks.length);
    const visibleThoughtLines = Math.min(thoughtLines.length, Math.max(2, completedSteps + outputStage + 1));
    const isDrafting = state.conversationPhase === "drafting";
    const isComplete = state.conversationPhase === "completed";
    const progress = Math.round(((completedSteps + outputStage) / (reasoningSteps.length + outputBlocks.length)) * 100);
    const phaseText = isComplete
      ? "分析完成"
      : isDrafting
        ? "正在生成最终输出"
        : "正在执行模型推理";

    app.innerHTML = `
      <section class="home-page conversation-page ${state.historyCollapsed ? "history-collapsed" : ""}">
        <aside class="history-rail">
          <div class="history-head">
            <strong>历史对话</strong>
            <button class="icon-button compact" type="button" data-toggle-history aria-label="收起历史">‹</button>
          </div>
          <button class="pill-button new-session" data-route="home">新建对话</button>
          <input class="history-search" placeholder="搜索对话标题" />
          ${(data.historyGroups || [])
            .map(
              (group) => `
                <section class="history-group">
                  <p>${group.label}</p>
                  ${group.items.map((item, index) => `<button class="session-item ${index === 0 && group.label === "今天" ? "active" : ""}">${item}</button>`).join("")}
                </section>
              `
            )
            .join("")}
        </aside>
        <button class="history-peek ${state.historyCollapsed ? "show" : ""}" type="button" data-toggle-history aria-label="展开历史">历史</button>
        <nav class="top-nav">
          <div class="brand-lockup"><span class="brand-dot"></span>RegInsight Agent · 监管内化智能体平台</div>
          <div class="nav-actions">
            <button class="pill-button" data-route="home">返回首页</button>
            <button class="pill-button" data-action="upload">上传材料</button>
            <button class="pill-button" data-route="tasks">任务中心</button>
          </div>
        </nav>
        <main class="conversation-main">
          <article class="chat-row user-row">
            <div class="chat-avatar">你</div>
            <div class="chat-bubble user-bubble">${escapeHtml(prompt)}</div>
          </article>
          <article class="chat-row assistant-row">
            <div class="chat-avatar agent-avatar"><span class="brand-dot tiny"></span></div>
            <section class="reasoning-panel">
              <div class="agent-run-status ${isComplete ? "done" : "running"}">
                <div>
                  <strong>${phaseText}</strong>
                  <p>${isComplete ? "已形成监管影响、Gap、整改任务和交付物建议。" : "正在按监管内化闭环调用模块并汇总证据。"}</p>
                </div>
                <span>${progress}%</span>
              </div>
              <div class="agent-progress" aria-label="对话生成进度"><span style="width:${progress}%"></span></div>
              <div class="thread-head">
                <div>
                  <strong>模型推理过程</strong>
                  <p>展示可解释的任务拆解、证据判断、风险取舍和输出自检。</p>
                </div>
                ${renderModelSelector()}
              </div>
              <section class="thinking-console" aria-label="模型思考轨迹">
                <div class="thinking-head">
                  <strong>模型思考轨迹</strong>
                  <span>${isComplete ? "已完成自检" : "实时展开中"}</span>
                </div>
                <div class="thinking-stream">
                  ${thoughtLines
                    .map((line, index) => {
                      const visible = index < visibleThoughtLines;
                      const active = index + 1 === visibleThoughtLines && !isComplete;
                      return `
                        <article class="thinking-line ${visible ? "visible" : "pending"} ${active ? "active" : ""}">
                          <span>${line.kind}</span>
                          <p>${visible ? line.text : "等待上下文完成后继续推理..."}</p>
                          <small>${visible ? line.source : "pending"}</small>
                        </article>
                      `;
                    })
                    .join("")}
                </div>
              </section>
              <section class="tool-call-row" aria-label="模块调用">
                ${reasoningSteps
                  .slice(0, completedSteps)
                  .map(
                    (step, index) => `
                      <article class="tool-call ${isComplete || isDrafting || index + 1 < completedSteps ? "done" : "active"}">
                        <span>${isComplete || isDrafting || index + 1 < completedSteps ? "✓" : "●"}</span>
                        <div>
                          <strong>${step.tool}</strong>
                          <p>${step.statusText}</p>
                        </div>
                      </article>
                    `
                  )
                  .join("")}
              </section>
              <section class="reasoning-steps">
                ${reasoningSteps
                  .map((step, index) => {
                    const order = index + 1;
                    const done = isComplete || isDrafting || order < completedSteps;
                    const active = !isComplete && !isDrafting && order === completedSteps;
                    const pending = order > completedSteps;
                    return `
                      <article class="reasoning-step ${done ? "done" : ""} ${active ? "active" : ""} ${pending ? "pending" : ""}">
                        <span>${done ? "✓" : order}</span>
                        <div>
                          <strong>${step.title}</strong>
                          <p>${pending ? "等待上一步完成后继续执行。" : step.detail}</p>
                          ${pending ? "" : `<small>${step.evidence}</small>`}
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </section>
            </section>
          </article>
          <article class="chat-row assistant-row output-row">
            <div class="chat-avatar agent-avatar"><span class="brand-dot tiny"></span></div>
            <section class="final-answer ${isComplete ? "is-complete" : ""}">
              <div class="thread-head">
                <div>
                  <h1 class="answer-title">最终输出</h1>
                  <p>${isComplete ? "以下内容已生成完成，可继续追问或进入各模块查看依据。" : "输出结果会按段落逐步生成，保留每段的来源说明。"}</p>
                </div>
                <span class="generation-state">${isComplete ? "已完成" : "输出生成中"}</span>
              </div>
              <section class="stream-output">
                <section class="reasoning-trace-summary">
                  <div class="trace-head">
                    <strong>关键推理链</strong>
                    <p>把模型的判断过程压缩成可展示、可复核、可落地的四段逻辑。</p>
                  </div>
                  <div class="trace-grid">
                    ${traceCards
                      .map(
                        (card) => `
                          <article>
                            <strong>${card.title}</strong>
                            <p>${card.body}</p>
                          </article>
                        `
                      )
                      .join("")}
                  </div>
                </section>
                ${outputBlocks
                  .map(
                    (block, index) => `
                      <article class="output-block ${index < outputStage ? "visible" : ""} ${index + 1 === outputStage && !isComplete ? "streaming" : ""}">
                        <strong>${block.title}</strong>
                        <p>${index < outputStage ? block.body : "正在组织内容与引用依据..."}</p>
                        <small>${index < outputStage ? block.meta : "等待生成"}</small>
                      </article>
                    `
                  )
                  .join("")}
              </section>
              <section class="metric-row conversation-metrics">
                ${renderMetric("监管义务", "12 项")}
                ${renderMetric("命中制度", "4 份")}
                ${renderMetric("高风险 Gap", "2 项")}
                ${renderMetric("关联处罚", "38 件")}
                ${renderMetric("建议任务", "5 项")}
                ${renderMetric("可生成交付物", "6 份")}
              </section>
              <div class="answer-grid">
                <article>
                  <strong>高风险 Gap</strong>
                  <p>GAP-006 适用范围不足；GAP-009 系统留痕证据不完整。</p>
                </article>
                <article>
                  <strong>整改建议</strong>
                  <p>优先补充日志保存期限、异常处理记录、资产隔离检查证据和月度抽检机制。</p>
                </article>
                <article>
                  <strong>可交付内容</strong>
                  <p>监管影响分析报告、外规-内规映射矩阵、Gap 分析报告、整改行动清单和制度修订草案。</p>
                </article>
              </div>
              <div class="inline-actions">
                <button class="pill-button" data-route="gap">查看 Gap 详情</button>
                <button class="pill-button" data-route="penalties">查看关联处罚</button>
                <button class="send-button wide-send" data-generate-package="true">生成报告包</button>
              </div>
            </section>
          </article>
        </main>
        <form class="agent-composer" data-composer>
          <button class="icon-button" type="button" data-action="upload" aria-label="上传材料">${icons.plus}</button>
          ${renderModelSelector()}
          <input class="composer-input" name="prompt" placeholder="继续追问当前监管内化任务…" value="" />
          <button class="send-button" type="submit" aria-label="发送">${icons.send}</button>
        </form>
      </section>
    `;
  }

  function renderWorkspace() {
    simulateSkillRun();
    const completed = state.completedSkillCount || 0;
    const generatedThread = state.generatedDraft
      ? `
          <article class="message generated-thread">
            <div class="thread-head">
              <strong>制度修订条款草案</strong>
              <button class="pill-button" data-route="artifacts">查看交付物</button>
            </div>
            <pre class="thread-preview">${escapeHtml(state.generatedDraft)}</pre>
          </article>
        `
      : "";

    app.innerHTML = `
      <section class="workspace">
        <aside class="side-panel">
          <div class="workspace-brand"><span class="brand-dot"></span>RegInsight Agent</div>
          <button class="pill-button" data-route="home">返回首页</button>
          <section class="side-section">
            <p class="side-title">当前任务</p>
            <strong>托管业务监管影响分析</strong>
          </section>
          <section class="side-section">
            <p class="side-title">会话历史</p>
            <button class="session-item active">托管业务监管影响分析</button>
            <button class="session-item">处罚案例风险启示</button>
            <button class="session-item ${state.generatedDraft ? "active" : ""}">制度修订条款草案</button>
          </section>
          <section class="side-section">
            <p class="side-title">任务摘要</p>
            <div class="task-stat"><span>已识别外规</span><strong>1 份</strong></div>
            <div class="task-stat"><span>命中制度</span><strong>3 份</strong></div>
            <div class="task-stat"><span>发现 Gap</span><strong>6 项</strong></div>
            <div class="task-stat"><span>交付物</span><strong>6 份</strong></div>
          </section>
        </aside>
        <main class="chat-panel">
          <div class="chat-scroll">
            ${renderLoopRibbon("workspace")}
            ${renderContextStrip()}
            ${renderActionNotice()}
            <article class="message user">${data.demoPrompt}</article>
            <article class="message">
              <h1 class="answer-title">已完成初步监管内化分析</h1>
              <p>该监管要求对托管业务的影响主要集中在资产隔离、关联交易识别、系统留痕、外包接口管理和整改闭环五个方面。</p>
              <p>当前 3 份内部制度中，已有部分条款覆盖监管要求，但在适用范围、异常交易复核、系统日志留存和证据归档方面存在待复核差异。结合近三年处罚案例，建议优先整改“操作留痕不足”和“资产隔离控制证据不完整”两类问题。</p>
              <section class="metric-row">
                ${renderMetric("关键义务", "12 项")}
                ${renderMetric("命中制度", "3 份")}
                ${renderMetric("高风险 Gap", "2 项")}
                ${renderMetric("待复核映射", "5 条")}
                ${renderMetric("关联处罚案例", "38 件")}
                ${renderMetric("可生成交付物", "6 份")}
              </section>
              <section class="skill-timeline">
                ${data.skills
                  .map((skill, index) => {
                    const isComplete = index < completed;
                    const isExpanded = (state.expandedSkillIds || []).includes(skill.id);
                    return `
                      <article class="skill-card ${isExpanded ? "expanded" : ""}">
                        <button class="skill-head skill-card-toggle" data-skill-toggle="${skill.id}">
                          <strong>${index + 1}. ${skill.title}</strong>
                          <span class="status-dot" aria-label="${isComplete ? "已完成" : "执行中"}"></span>
                        </button>
                        <p>${isComplete ? skill.summary : "Agent 正在调度该 Skill..."}</p>
                        <small>${isComplete ? skill.output : "执行中"}</small>
                        ${isExpanded ? `<div class="skill-details">${skill.details}</div>` : ""}
                      </article>
                    `;
                  })
                  .join("")}
              </section>
              <div class="recommendations">
                <button class="question-chip" data-route="gap">风险最高的 Gap 是什么？</button>
                <button class="question-chip" data-route="gap">哪些结论需要人工复核？</button>
                <button class="question-chip" data-generate-draft="true">生成制度修订条款</button>
                <button class="question-chip" data-route="penalties">结合处罚案例给出整改优先级</button>
              </div>
            </article>
            ${generatedThread}
          </div>
          <form class="agent-composer workspace-composer" data-composer>
            <button class="icon-button" type="button" data-action="upload" aria-label="上传材料">${icons.plus}</button>
            <input class="composer-input" name="prompt" placeholder="继续追问当前监管内化任务…" />
            <button class="send-button" type="submit" aria-label="发送">${icons.send}</button>
          </form>
        </main>
        <aside class="evidence-panel">
          <nav class="evidence-tabs">
            ${[
              ["process", "执行过程"],
              ["citations", "引用依据"],
              ["artifacts", "交付物"],
              ["context", "上下文"]
            ]
              .map(
                ([tab, label]) => `<button class="tab-button ${state.activeEvidenceTab === tab ? "active" : ""}" data-tab="${tab}">${label}</button>`
              )
              .join("")}
          </nav>
            <section class="evidence-content">${renderEvidenceContent()}</section>
        </aside>
      </section>
      ${renderPreviewPanel()}
    `;
  }

  function renderGapAnalysis() {
    ensureClauseSelection();
    const selectedGap = getSelectedGap();
    const rows = [
      ["G-001", "资产隔离", "R-001", "建立托管资产与自有资产、他人资产的隔离机制，确保分别管理、独立核算。", "托管业务管理办法 第4.1条已规定托管资产与自有资产隔离", "未明确他人资产隔离要求及独立核算细则。", "部分满足", "中风险", "补充他人资产隔离与独立核算要求", "GAP-006"],
      ["G-002", "系统留痕", "R-003", "留存关键操作日志与系统运行日志，确保可追溯、不可篡改，保存期限不少于10年。", "数据安全与系统操作规程第5.2条规定了日志留存，保存期限为5年。", "日志保存期限不足，未明确不可篡改要求及覆盖范围。", "未满足", "高风险", "延长日志保存期限至不少于10年；增加不可篡改要求", "GAP-009"],
      ["G-003", "关联交易", "R-007", "细化关联交易识别、审批、执行及披露要求，防范利益冲突。", "关联交易管理细则已覆盖识别与审批流程。", "披露要求不完整，未明确内部报告与外部披露频次。", "部分满足", "中风险", "补充披露频次、内容及报告路径", "GAP-011"],
      ["G-004", "外包接口", "R-009", "外包服务接口需具备安全管控与监控能力，异常情况需及时告警与响应。", "外包风险管理办法第6.3条规定了接口安全管理要求。", "未要求异常告警与响应时限，缺少监控指标说明。", "满足", "低风险", "补充异常告警与响应时限及监控指标", "GAP-008"]
    ];

    app.innerHTML = `
      <section class="product-page">
        ${renderProtoHeader(
          "差异分析",
          "外规与内部制度条款级比对、Gap识别与任务闭环",
          `<button class="pill-button">选择外规</button><button class="pill-button">选择内部制度</button><button class="send-button wide-action" data-generate-package="true">生成报告</button>`
        )}
        <section class="context-chip-row">
          <span>外规：商业银行资产托管业务监管要求</span>
          <span>内规：4份制度</span>
          <span>分析批次：2026-07</span>
        </section>
        ${renderProtoKpis([
          { label: "监管义务", value: "12项", delta: "较上批次 ↑ 2", icon: "shield", tint: "green" },
          { label: "已映射", value: "9项", delta: "较上批次 ↑ 1", icon: "git-compare", tint: "blue" },
          { label: "满足", value: "4项", delta: "33.3%", icon: "shield", tint: "green" },
          { label: "部分满足", value: "5项", delta: "41.7%", icon: "workflow", tint: "amber" },
          { label: "未满足", value: "2项", delta: "16.7%", icon: "scale", tint: "rose" },
          { label: "高风险 Gap", value: "2项", delta: "较上批次 ↑ 1", icon: "scale", tint: "rose" },
          { label: "待派发任务", value: "5项", delta: "较上批次 ↑ 2", icon: "file-text", tint: "violet" }
        ])}
        <section class="proto-card compact-filter-card">
          <div class="filter-row">
            ${renderFakeSelect("外规文件 商业银行资产托管...")}
            ${renderFakeSelect("内部制度 4份制度")}
            ${renderFakeSelect("业务领域 全部")}
            ${renderFakeSelect("满足度 全部")}
            ${renderFakeSelect("风险等级 全部")}
            ${renderFakeSelect("复核状态 全部")}
            <button class="send-button wide-action">开始 Gap 分析</button>
            <button class="pill-button">重新映射</button>
            <button class="pill-button">导出矩阵</button>
          </div>
        </section>
        <section class="gap-layout">
          <section class="proto-card">
            <table class="prototype-table gap-table">
              <thead>
                <tr>
                  <th>编号</th>
                  <th>领域</th>
                  <th>外规条款</th>
                  <th>外规要求</th>
                  <th>内规现状</th>
                  <th>Gap描述</th>
                  <th>满足度</th>
                  <th>风险等级</th>
                  <th>整改建议</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    ([no, domain, clause, req, policy, gapText, satisfy, risk, remediation, gapId], index) => `
                      <tr class="${index === 1 ? "active-row" : ""}">
                        <td>${index === 1 ? "● " : ""}${no}</td>
                        <td><span class="badge">${domain}</span></td>
                        <td>${clause}</td>
                        <td>${req}</td>
                        <td>${policy}</td>
                        <td>${gapText}</td>
                        <td><span class="badge ${satisfy === "未满足" ? "high" : satisfy === "部分满足" ? "medium" : "low"}">${satisfy}</span></td>
                        <td><span class="badge ${risk === "高风险" ? "high" : risk === "中风险" ? "medium" : "low"}">${risk}</span></td>
                        <td>${remediation}</td>
                        <td><button class="pill-button" data-gap="${gapId}">查看详情</button><button class="pill-button" data-dispatch-gap="${gapId}">派发任务</button><button class="pill-button" data-generate-package="true">加入报告</button></td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
            <section class="closure-strip wide">
              ${["识别Gap", "生成整改建议", "派发任务", "责任部门处理", "复核验收", "关闭"]
                .map((step, index) => `<span class="${index < 3 ? "active" : ""}">${step}</span>`)
                .join("")}
            </section>
          </section>
          <aside class="detail-drawer-v2">
            <div class="drawer-head"><strong>G-002 系统留痕证据不完整</strong><span class="badge high">高风险</span></div>
            <section class="gap-detail-stack">
              <article><strong>外规要求</strong><p>留存关键操作日志与系统运行日志，确保可追溯、不可篡改，保存期限不少于10年。</p></article>
              <article><strong>内规现状</strong><p>数据安全与系统操作规程第5.2条规定了日志留存，保存期限为5年。</p></article>
              <article><strong>Gap描述</strong><p>日志保存期限不足，未明确不可篡改要求及覆盖范围。</p></article>
              <article><strong>风险依据</strong><p>近三年相关处罚中，31%的案例涉及系统留痕不足，平均处罚金额为 <b class="risk-high">820万元</b>。</p></article>
              <article><strong>整改建议</strong><p>延长日志保存期限至不少于10年；增加不可篡改要求；明确日志覆盖范围与关键字段。</p></article>
            </section>
            <div class="dispatch-box">
              <strong>派发外规内化任务</strong>
              <label>责任部门 <span>信息科技部 / 合规部⌄</span></label>
              <label>优先级 <span>高⌄</span></label>
              <label>截止时间 <span>2026-07-22⌄</span></label>
              <button class="send-button wide-action" data-dispatch-gap="GAP-009">派发外规内化任务</button>
              <button class="pill-button" data-generate-draft="true">生成制度修订条款</button>
            </div>
          </aside>
        </section>
        ${renderBottomPrompt("gap", "直接提问：哪些 Gap 需要优先派发整改任务？", ["风险最高的 Gap 是什么？", "哪些结论需要人工复核？", "生成整改任务清单"])}
      </section>
      ${renderPreviewPanel()}
    `;
  }

  function renderModuleAssistant(scope, title, questions, answerHtml) {
    return `
      <aside class="assistant-panel module-assistant">
        <h2 class="module-title">${title}</h2>
        <form class="mini-query" data-query-scope="${scope}">
          <input name="query" placeholder="输入自然语言问题…" />
          <button class="send-button mini-send" type="submit" aria-label="提问">${icons.send}</button>
        </form>
        <div class="prompt-stack">
          ${(questions || [])
            .map((question) => `<button class="session-item" data-quick-query="${scope}" data-query="${question}">${question}</button>`)
            .join("")}
        </div>
        <article class="message answer-panel">${answerHtml}</article>
      </aside>
    `;
  }

  function renderProtoHeader(title, subtitle, actions = "") {
    return `
      <header class="proto-header">
        <div class="proto-title">
          <button class="icon-button compact" data-route="home" aria-label="返回">${icons["arrow-left"]}</button>
          <button class="icon-button compact" data-route="home" aria-label="首页">${icons.home}</button>
          <div>
            <h1>${title}</h1>
            ${subtitle ? `<p>${subtitle}</p>` : ""}
          </div>
        </div>
        <div class="proto-actions">${actions}</div>
      </header>
    `;
  }

  function renderProtoKpis(items) {
    return `
      <section class="proto-kpi-grid">
        ${items
          .map(
            (item) => `
              <article class="proto-kpi">
                <span class="proto-kpi-icon tint-${item.tint || "green"}">${icons[item.icon] || icons["file-text"]}</span>
                <div>
                  <p>${item.label}</p>
                  <strong>${item.value}</strong>
                  <small>${item.delta || ""}</small>
                </div>
              </article>
            `
          )
          .join("")}
      </section>
    `;
  }

  function renderFakeSelect(label) {
    return `<button class="filter-select">${label}⌄</button>`;
  }

  function renderBottomPrompt(scope, placeholder, chips = []) {
    return `
      <section class="proto-prompt">
        <div class="prompt-chip-row">
          ${chips.map((chip) => `<button class="question-chip" data-quick-query="${scope}" data-query="${chip}">${chip}</button>`).join("")}
        </div>
        <form class="proto-composer" data-query-scope="${scope}">
          <button class="icon-button" type="button" data-action="upload" aria-label="上传材料">${icons.plus}</button>
          ${renderModelSelector()}
          <input class="composer-input" name="query" placeholder="${placeholder}" />
          <button class="send-button" type="submit" aria-label="发送">${icons.send}</button>
        </form>
      </section>
    `;
  }

  function progressBar(value, tone = "green") {
    return `<span class="coverage-bar ${tone}"><span style="width:${value}%"></span></span>`;
  }

  function getClauseMapping(clauseId) {
    return data.mappings.find((mapping) => mapping.regulationClause === clauseId) || null;
  }

  function getClauseRiskTone(clause, mapping) {
    const riskText = `${mapping?.risk || ""}${clause?.riskSignal || ""}`;
    if (riskText.includes("高") || riskText.includes("处罚")) return "high";
    if (riskText.includes("中") || riskText.includes("不足") || riskText.includes("缺")) return "medium";
    return "low";
  }

  function getObligationType(clause) {
    const text = `${clause?.title || ""}${clause?.text || ""}`;
    if (/不得|禁止|严禁/.test(text)) return "禁止性";
    if (/不得超过|仅可|只能/.test(text)) return "限制性";
    if (/报送|备案|审批|复核|检查/.test(text)) return "程序性";
    if (/可以|授权/.test(text)) return "授权性";
    return "强制性";
  }

  function getRegulationAction(clause) {
    const text = `${clause?.title || ""}${clause?.text || ""}`;
    if (/日志|留痕|记录|保存|保留/.test(text)) return "保存/归档";
    if (/审批|复核|核查|检查/.test(text)) return "审批/检查";
    if (/关联交易|识别/.test(text)) return "监测/识别";
    if (/建立|机制|清单/.test(text)) return "建立/制定";
    return "制定/修订";
  }

  function buildClauseDimensions(regulation, clause) {
    const mapping = getClauseMapping(clause?.id);
    const gap = data.gaps.find((item) => item.id === mapping?.gapId);
    const obligationType = getObligationType(clause);
    const action = getRegulationAction(clause);
    const suggestedActions = clause?.suggestedActions?.length ? clause.suggestedActions : ["补充制度条款", "明确责任部门", "形成可检查证据"];

    return [
      {
        title: "维度一：监管意图",
        icon: "shield",
        body: [
          ["政策背景", `${regulation.title}聚焦${clause.category}等托管业务关键风险，要求从原则性管理走向可验证控制。`],
          ["监管目标", `通过${clause.title}，强化业务隔离、过程留痕和责任闭环。`],
          ["风险关切", clause.riskSignal],
          ["预期效果", "形成制度可映射、流程可执行、系统可留痕、检查可取证的内化结果。"]
        ]
      },
      {
        title: "维度二：监管要求",
        icon: "file-text",
        body: [
          ["编号", clause.id],
          ["类型", obligationType],
          ["主体", regulation.owner || "相关责任部门"],
          ["动作", action],
          ["内容", clause.text],
          ["时限", regulation.effectiveDate ? `${regulation.effectiveDate}前完成制度内化与证据准备` : "按监管文件生效要求执行"]
        ]
      },
      {
        title: "维度三：适用对象",
        icon: "book-open",
        body: [
          ["直接适用机构", "商业银行及托管业务经营管理部门"],
          ["间接适用机构", "合规管理、运营管理、信息科技、内控审计等协同部门"],
          ["重点场景", clause.keywords?.join(" / ") || clause.category],
          ["豁免对象", "演示口径下未识别明确豁免对象，正式落地需人工复核适用范围。"]
        ]
      },
      {
        title: "维度四：操作要求",
        icon: "workflow",
        body: suggestedActions.map((actionItem, index) => [
          `步骤 ${index + 1}`,
          `${actionItem}；同步明确责任人、触发条件、留痕材料和复核频率。`
        ])
      },
      {
        title: "维度五：检查重点",
        icon: "file-search",
        body: [
          ["控制点", `${clause.category}控制是否进入制度、流程、系统和证据台账。`],
          ["违规表现", clause.riskSignal],
          ["检查方法", "抽取制度条款、系统日志、复核记录、台账和整改验证材料进行穿透核验。"],
          ["处罚依据", gap ? `关联 ${gap.id} ${gap.title}，可联动监管处罚案例校准风险等级。` : "暂无直接 Gap，建议进入制度映射后复核。"]
        ]
      }
    ];
  }

  function renderRegulationDetail() {
    const regulation = getSelectedRegulation();
    const clauses = regulation?.clauses || [];
    const selectedClause = getSelectedRegulationClause();
    const mapping = getClauseMapping(selectedClause?.id);
    const selectedGap = data.gaps.find((gap) => gap.id === mapping?.gapId);
    const dimensions = buildClauseDimensions(regulation, selectedClause);
    const clauseRows = clauses.map((clause) => {
      const clauseMapping = getClauseMapping(clause.id);
      const tone = getClauseRiskTone(clause, clauseMapping);
      return { clause, mapping: clauseMapping, tone };
    });
    const highRiskCount = clauseRows.filter((item) => item.tone === "high").length;

    app.innerHTML = `
      <section class="product-page regulation-detail-page">
        ${renderProtoHeader(
          "外规逐条解读",
          "按监管意图、监管要求、适用对象、操作要求、检查重点五维拆解",
          `<button class="pill-button" data-route="regulations">返回外规清单</button><button class="pill-button" data-route="gap">进入差异分析</button><button class="send-button wide-action" data-generate-package="true">生成解读报告</button>`
        )}
        <section class="interpretation-summary">
          <article class="interpretation-title-card">
            <div>
              <span class="badge low">${regulation.issuer}</span>
              <span class="badge ${regulation.impact === "高" ? "high" : "medium"}">${regulation.impact}影响</span>
              <h2>${regulation.title}</h2>
              <p>${regulation.summary}</p>
            </div>
            <div class="interpretation-meta">
              <span>发布时间：${regulation.publishDate}</span>
              <span>生效时间：${regulation.effectiveDate}</span>
              <span>责任部门：${regulation.owner}</span>
            </div>
          </article>
          ${renderProtoKpis([
            { label: "拆解条款", value: `${clauses.length}`, delta: "逐条解读", icon: "file-text", tint: "green" },
            { label: "五维输出", value: "5", delta: "意图/要求/对象/操作/检查", icon: "layers", tint: "blue" },
            { label: "监管动作", value: "12类", delta: "建立/保存/检查等", icon: "workflow", tint: "green" },
            { label: "高风险线索", value: `${highRiskCount}`, delta: "需优先映射", icon: "scale", tint: "rose" },
            { label: "关联 Gap", value: `${new Set(clauseRows.map((item) => item.mapping?.gapId).filter(Boolean)).size}`, delta: "可进入闭环", icon: "git-compare", tint: "amber" }
          ])}
        </section>
        <section class="interpretation-layout">
          <aside class="clause-outline proto-card">
            <div class="drawer-head">
              <strong>条款目录</strong>
              <span class="badge low">${clauses.length} 条</span>
            </div>
            <div class="clause-list">
              ${clauseRows
                .map(
                  ({ clause, mapping, tone }) => `
                    <button class="clause-outline-item ${clause.id === selectedClause?.id ? "active" : ""}" data-regulation-clause="${clause.id}">
                      <span>${clause.id}</span>
                      <strong>${clause.title}</strong>
                      <small>${clause.category} · ${mapping?.satisfaction || "待映射"}</small>
                      <em class="${tone}">${tone === "high" ? "高关注" : tone === "medium" ? "需复核" : "已覆盖"}</em>
                    </button>
                  `
                )
                .join("")}
            </div>
          </aside>
          <main class="clause-decomposition">
            <section class="proto-card source-clause-card">
              <div class="drawer-head">
                <div>
                  <strong>${selectedClause?.id} ${selectedClause?.title}</strong>
                  <p>${selectedClause?.category} · ${getObligationType(selectedClause)} · ${getRegulationAction(selectedClause)}</p>
                </div>
                <span class="badge ${getClauseRiskTone(selectedClause, mapping)}">${mapping?.risk || "待评估"}风险</span>
              </div>
              <blockquote>${selectedClause?.text}</blockquote>
              <div class="tag-cloud">
                ${(selectedClause?.keywords || []).map((keyword) => `<span class="tag-chip">${keyword}</span>`).join("")}
              </div>
            </section>
            <section class="dimension-stack">
              ${dimensions
                .map(
                  (dimension) => `
                    <article class="dimension-card">
                      <div class="dimension-head">
                        <span class="row-icon tint-green">${icons[dimension.icon] || icons["file-text"]}</span>
                        <strong>${dimension.title}</strong>
                      </div>
                      <dl>
                        ${dimension.body.map(([label, value]) => `<dt>${label}</dt><dd>${value || "待补充"}</dd>`).join("")}
                      </dl>
                    </article>
                  `
                )
                .join("")}
            </section>
          </main>
          <aside class="interpretation-side">
            <section class="detail-drawer-v2">
              <div class="drawer-head"><strong>制度映射与风险</strong><span class="badge ${mapping?.satisfaction === "未满足" ? "high" : mapping?.satisfaction === "部分满足" ? "medium" : "low"}">${mapping?.satisfaction || "待映射"}</span></div>
              <dl class="penalty-detail-list">
                <dt>匹配内规</dt><dd>${mapping?.policy || "尚未完成制度匹配"}</dd>
                <dt>置信度</dt><dd>${mapping?.confidence ? `${mapping.confidence}%` : "待计算"}</dd>
                <dt>复核状态</dt><dd>${mapping?.review || "待复核"}</dd>
                <dt>关联 Gap</dt><dd>${selectedGap ? `${selectedGap.id} ${selectedGap.title}` : "暂无"}</dd>
                <dt>整改建议</dt><dd>${selectedGap?.remediation || selectedClause?.suggestedActions?.join("；")}</dd>
              </dl>
              <div class="inline-actions vertical-actions">
                ${selectedGap ? `<button class="send-button wide-action" data-gap="${selectedGap.id}">查看 Gap</button>` : ""}
                ${selectedGap ? `<button class="pill-button" data-dispatch-gap="${selectedGap.id}">派发内化任务</button>` : ""}
                <button class="pill-button" data-route="policies">查看制度匹配</button>
              </div>
            </section>
            <section class="detail-drawer-v2">
              <div class="drawer-head"><strong>增强解读链路</strong><span class="badge low">参考附件</span></div>
              <ol class="interpretation-chain">
                <li>法律条文解析：按“第X条/子项”形成独立条款。</li>
                <li>NPL监管动作抽取：识别建立、保存、检查、整改等动作。</li>
                <li>LLM意图推理：补充政策背景、监管目标和风险关切。</li>
                <li>案例/上位法增强：用于校准风险等级与检查重点。</li>
                <li>输出结构化义务库：支撑后续制度映射和 Gap 闭环。</li>
              </ol>
            </section>
          </aside>
        </section>
        ${state.regulationAnswer ? `<section class="proto-answer interpretation-answer">${state.regulationAnswer}</section>` : ""}
        ${renderBottomPrompt("regulations", "直接提问：逐条解释这份外规中的系统留痕要求", ["逐条解释监管意图", "生成五维义务清单", "哪些条款需要进入 Gap 分析？"])}
      </section>
    `;
  }

  function renderRegulationsCenter() {
    const answer = state.regulationAnswer || buildRegulationAnswer("");
    const rows = [
      ["商业银行资产托管业务监管要求", "银保监规〔2023〕7号", "国家金融监督管理总局", "2023-06-30", "现行有效", "已解读", "REG-2026-001"],
      ["银行业金融机构数据安全管理指引", "银保监办发〔2022〕48号", "国家金融监督管理总局", "2022-09-30", "现行有效", "已解读", "REG-2025-017"],
      ["商业银行外包风险管理办法", "银保监规〔2021〕3号", "国家金融监督管理总局", "2021-02-01", "现行有效", "解读中", "REG-2025-009"],
      ["金融机构关联交易管理办法", "银保监规〔2019〕1号", "国家金融监督管理总局", "2019-01-30", "现行有效", "待解读", "REG-2025-011"],
      ["商业银行表外业务风险管理指引", "银监发〔2010〕26号", "原中国银行业监督管理委员会", "2010-04-12", "废止", "已解读", "REG-2010-026"]
    ];

    app.innerHTML = `
      <section class="product-page">
        ${renderProtoHeader(
          "外规中心",
          "",
          `<button class="pill-button" data-action="upload">导入外规</button><button class="pill-button">订阅更新</button>`
        )}
        ${renderProtoKpis([
          { label: "外规总量", value: "1,284", delta: "较上月 ↑ 12", icon: "file-text", tint: "green" },
          { label: "已解读", value: "936", delta: "72.9% · 较上月 ↑ 8.6%", icon: "shield", tint: "blue" },
          { label: "本月新发", value: "42", delta: "较上月 ↑ 6", icon: "file-search", tint: "green" },
          { label: "待解读", value: "31", delta: "较上月 ↓ 3", icon: "workflow", tint: "amber" },
          { label: "现行有效", value: "1,102", delta: "85.8% · 较上月 ↑ 3.2%", icon: "shield", tint: "green" }
        ])}
        <section class="proto-card">
          <div class="filter-row">
            <input class="filter-input" placeholder="搜索外规名称、发布机构或关键词..." />
            ${renderFakeSelect("名称")}
            ${renderFakeSelect("发布机构")}
            ${renderFakeSelect("发布时间")}
            ${renderFakeSelect("状态")}
            <button class="send-button search-action">搜索</button>
          </div>
          <table class="prototype-table">
            <thead>
              <tr>
                <th>外规名称</th>
                <th>发布机构</th>
                <th>发布时间 ↓</th>
                <th>状态</th>
                <th>解读状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  ([title, code, issuer, date, status, readStatus, id], index) => `
                    <tr>
                      <td>
                        <button class="table-title" data-regulation="${id}">
                          <span class="row-icon tint-${index === 1 ? "blue" : index === 2 ? "amber" : index === 3 ? "violet" : "green"}">${icons["file-text"]}</span>
                          <strong>${title}</strong>
                          <small>${code}</small>
                        </button>
                      </td>
                      <td>${issuer}</td>
                      <td>${date}</td>
                      <td><span class="badge ${status === "废止" ? "" : "low"}">${status}</span></td>
                      <td><span class="badge ${readStatus === "待解读" ? "medium" : "low"}">${readStatus}</span></td>
                      <td><button class="pill-button" data-regulation="${id}">${readStatus === "待解读" ? "解读" : "查看解读"} ›</button></td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </section>
        ${state.regulationAnswer ? `<section class="proto-answer">${answer}</section>` : ""}
        ${renderBottomPrompt("regulations", "直接提问：这份外规对托管业务制度有什么影响？", ["本月新发外规有哪些？", "哪些外规涉及系统留痕？", "解读资产托管监管要求"])}
      </section>
    `;
  }

  function renderPoliciesCenter() {
    const answer = state.policyAnswer || buildPolicyAnswer("");
    const rows = [
      ["POL-001", "托管业务管理办法", "托管业务部", "V2.1", "2025-05-01", "正式版", "覆盖充分", 88, "12条外规", "3项", "green"],
      ["POL-002", "关联交易与利益冲突管理细则", "合规管理部", "V1.3", "2025-04-28", "正式版", "部分覆盖", 65, "8条外规", "1项", "amber"],
      ["POL-003", "托管业务数据安全与系统操作规程", "信息技术部", "V1.2", "2025-04-10", "修订中", "待匹配", 0, "0条外规", "-", "blue"],
      ["POL-004", "监管检查整改闭环管理办法", "合规管理部", "V1.0", "2025-03-20", "正式版", "需修订", 35, "6条外规", "5项", "rose"]
    ];

    app.innerHTML = `
      <section class="product-page">
        ${renderProtoHeader(
          "内部制度中心",
          "",
          `<button class="pill-button" data-action="upload">上传制度</button><button class="pill-button">版本管理</button><button class="send-button wide-action" data-route="gap">发起覆盖检查</button>`
        )}
        ${renderProtoKpis([
          { label: "制度总量", value: "286", delta: "较上月 ↑ 16", icon: "file-text", tint: "green" },
          { label: "已匹配外规", value: "174", delta: "较上月 ↑ 12", icon: "git-compare", tint: "blue" },
          { label: "需修订", value: "38", delta: "较上月 ↑ 5", icon: "file-search", tint: "amber" },
          { label: "覆盖率", value: "72%", delta: "较上月 ↑ 6%", icon: "workflow", tint: "blue" },
          { label: "高风险 Gap", value: "12", delta: "较上月 ↓ 2", icon: "scale", tint: "rose" }
        ])}
        <section class="proto-card">
          <div class="filter-row">
            <input class="filter-input" placeholder="搜索制度名称、责任部门或关键词..." />
            ${renderFakeSelect("制度名称")}
            ${renderFakeSelect("责任部门")}
            ${renderFakeSelect("版本状态")}
            ${renderFakeSelect("覆盖状态")}
            ${renderFakeSelect("匹配外规")}
            <button class="send-button search-action">搜索</button>
            <button class="pill-button">批量匹配外规</button>
          </div>
          <table class="prototype-table">
            <thead>
              <tr>
                <th>制度名称</th>
                <th>责任部门</th>
                <th>版本</th>
                <th>生效时间</th>
                <th>覆盖状态</th>
                <th>匹配外规</th>
                <th>Gap 数</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  ([id, title, owner, version, date, versionStatus, coverStatus, coverage, matched, gaps, tone]) => `
                    <tr>
                      <td>
                        <button class="table-title" data-policy="${id}">
                          <span class="row-icon tint-${tone === "rose" ? "amber" : tone}">${icons["book-open"]}</span>
                          <strong>${title}</strong>
                        </button>
                      </td>
                      <td>${owner}</td>
                      <td>${version} <span class="badge ${versionStatus === "修订中" ? "" : "low"}">${versionStatus}</span></td>
                      <td>${date}</td>
                      <td><span class="badge ${tone === "rose" ? "high" : tone === "amber" ? "medium" : "low"}">${coverStatus}</span> ${progressBar(coverage, tone)}</td>
                      <td>${matched}</td>
                      <td><span class="badge ${gaps === "-" ? "" : tone === "rose" ? "high" : "medium"}">${gaps}</span></td>
                      <td>
                        <div class="inline-actions">
                          <button class="pill-button" data-route="gap">查看匹配</button>
                          <button class="pill-button" data-generate-draft="true">${coverStatus === "待匹配" ? "匹配外规" : "发起修订"}</button>
                        </div>
                      </td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </section>
        ${state.policyAnswer ? `<section class="proto-answer">${answer}</section>` : ""}
        ${renderBottomPrompt("policies", "直接提问：哪些制度与资产托管监管要求存在差异？", ["哪些制度需要优先修订？", "查找覆盖系统留痕要求的制度", "对比托管业务管理办法与外规"])}
      </section>
    `;
  }

  function renderTasksCenter() {
    const phases = ["全部", ...data.skills.map((skill) => skill.title)];
    const allTasks = getAllTasks();
    const visibleTasks = allTasks.filter((task) => state.taskPhaseFilter === "全部" || task.phase === state.taskPhaseFilter);
    const selectedTask = visibleTasks.find((task) => task.id === state.selectedTaskId) || visibleTasks[0] || getSelectedTask();
    const answer = state.taskAnswer || buildTaskAnswer("");

    app.innerHTML = `
      <section class="analysis-page">
        <header class="analysis-header">
          <div>
            <button class="pill-button" data-route="home">返回首页</button>
            <h1>监管内化任务</h1>
            <p class="module-desc">按五大 Skill 管理任务、责任人、进度和下一步动作</p>
          </div>
          <button class="pill-button" data-route="workspace">进入 Agent 工作台</button>
        </header>
        ${renderLoopRibbon("tasks")}
        ${renderContextStrip()}
        ${renderActionNotice()}
        <section class="metric-row">
          ${renderMetric("任务总数", `${allTasks.length} 项`)}
          ${renderMetric("高优先级", `${allTasks.filter((item) => item.priority === "高").length} 项`)}
          ${renderMetric("进行/待处理", `${allTasks.filter((item) => item.status !== "已完成").length} 项`)}
          ${renderMetric("平均进度", `${Math.round(allTasks.reduce((sum, item) => sum + item.progress, 0) / allTasks.length)}%`)}
        </section>
        <section class="module-workbench">
          <aside class="module-list">
            <h2 class="module-title">Skill 阶段</h2>
            <div class="tag-cloud vertical">
              ${phases.map((phase) => `<button class="tag-chip ${phase === state.taskPhaseFilter ? "active" : ""}" data-task-phase="${phase}">${phase}</button>`).join("")}
            </div>
          </aside>
          <main class="module-main">
            <section class="task-board">
              ${visibleTasks
                .map(
                  (task) => `
                    <button class="task-card ${task.id === selectedTask?.id ? "active" : ""}" data-task="${task.id}">
                      <span class="badge ${task.priority === "高" ? "high" : "medium"}">${task.priority}优先级</span>
                      <strong>${task.title}</strong>
                      <p>${task.phase} · ${task.owner} · ${task.status}</p>
                      <span class="bar-track"><span class="bar-fill" style="width:${task.progress}%"></span></span>
                      <small>${task.progress}% · ${task.dueDate}</small>
                    </button>
                  `
                )
                .join("")}
            </section>
            <article class="detail-panel rich-detail task-detail">
              <h2>${selectedTask?.id} · ${selectedTask?.title}</h2>
              <p>${selectedTask?.output}</p>
              ${selectedTask?.gapId ? `<p><span class="badge high">关联 ${selectedTask.gapId}</span></p>` : ""}
              <h3>下一步动作</h3>
              <p>${selectedTask?.nextAction}</p>
              <div class="inline-actions">
                <button class="pill-button" data-route="workspace">继续分析</button>
                ${selectedTask?.gapId ? `<button class="pill-button" data-gap="${selectedTask.gapId}">查看 Gap</button>` : ""}
                <button class="pill-button" data-route="artifacts">查看交付物</button>
              </div>
            </article>
          </main>
          ${renderModuleAssistant("tasks", "任务编排助手", data.moduleQuestions?.tasks, answer)}
        </section>
      </section>
    `;
  }

  function renderArtifactsCenter() {
    const rows = [
      ["监管影响分析报告", "报告", "外规识别", "2024-05-20 10:30", "已审阅", "下载"],
      ["外规-内规映射矩阵", "报表", "制度对标", "2024-05-20 11:05", "待确认", "导出"],
      ["Gap分析报告", "报告", "Gap分析", "2024-05-20 11:40", "已生成", "下载"],
      ["整改建议方案", "方案", "整改落地", "2024-05-20 14:20", "待审阅", "派发"],
      ["整改行动清单 / 责任分解表", "表格", "整改落地", "2024-05-20 15:10", "待确认", "导出"],
      ["制度修订条款草案", "草案", "制度生成", "2024-05-20 16:00", "法律合规复核", "修订"]
    ];

    app.innerHTML = `
      <section class="product-page delivery-proto-page">
        <header class="delivery-head">
          <div>
            <h1>交付中心</h1>
            <p>整改建议方案、报告报表与闭环交付</p>
          </div>
          <div class="inline-actions">
            <button class="pill-button" data-route="home">${icons.home}<span>返回首页</span></button>
            <span class="pill-button status-action">● 本周已更新 12 项</span>
            ${renderModelSelector()}
          </div>
        </header>
        <section class="delivery-process">
          ${["外规识别", "制度对标", "Gap分析", "整改建议", "报告/报表输出"]
            .map((step, index) => `<span class="${index === 4 ? "active" : ""}">${step}</span>`)
            .join("<b>→</b>")}
        </section>
        ${renderProtoKpis([
          { label: "已生成交付物", value: "36", icon: "file-text", tint: "green" },
          { label: "整改建议", value: "128", icon: "workflow", tint: "green" },
          { label: "待确认责任部门", value: "17", icon: "book-open", tint: "green" },
          { label: "高优先级任务", value: "9", icon: "file-search", tint: "green" },
          { label: "已导出报告", value: "24", icon: "scale", tint: "green" },
          { label: "本周更新", value: "12", icon: "file-search", tint: "green" }
        ])}
        <section class="delivery-main-grid">
          <section class="proto-card">
            <div class="delivery-toolbar">
              <input class="filter-input" placeholder="搜索交付物、外规、部门" />
              <button class="tag-chip active">全部</button>
              <button class="tag-chip">报告</button>
              <button class="tag-chip">报表</button>
              <button class="tag-chip">制度草案</button>
              <button class="tag-chip">行动清单</button>
              <button class="filter-select">待审阅⌄</button>
            </div>
            <table class="prototype-table">
              <thead>
                <tr>
                  <th>交付物名称</th>
                  <th>类型</th>
                  <th>来源阶段</th>
                  <th>生成时间</th>
                  <th>审阅状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    ([title, type, source, time, status, action], index) => `
                      <tr class="${index === 3 ? "active-row" : ""}">
                        <td><span class="row-icon tint-green">${icons["file-text"]}</span><strong>${title}</strong></td>
                        <td>${type}</td>
                        <td>${source}</td>
                        <td>${time}</td>
                        <td><span class="status-dot tiny"></span>${status}</td>
                        <td><button class="text-action" data-delivery-item="${index === 3 ? "PKG-REPORT" : "ART-003"}">预览</button><button class="text-action" data-download="${index === 3 ? "PKG-REPORT" : "ART-003"}">${action}</button></td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
            <section class="closure-strip wide delivery-closure">
              ${["方案生成", "责任确认", "任务派发", "整改执行", "复核验收", "归档交付"]
                .map((step, index) => `<span class="${index < 2 ? "active" : ""}">${step}</span>`)
                .join("")}
            </section>
          </section>
          <aside class="delivery-scheme-panel">
            <div class="drawer-head"><strong>整改建议方案</strong><span class="badge low">待审阅</span></div>
            <div class="scheme-tags"><span class="badge high">高优先级</span><span class="badge">2026-08-01 截止</span><span class="badge">须法务复核</span></div>
            <h2>四维整改矩阵</h2>
            ${(data.remediationDimensions || [])
              .map(
                (item) => `
                  <article class="scheme-row">
                    <span class="row-icon tint-green">${icons[item.id === "process" ? "workflow" : item.id === "system" ? "scale" : item.id === "control" ? "git-compare" : "book-open"]}</span>
                    <div><strong>${item.name}：${item.summary.split("，")[0]}</strong><p>${item.summary}</p></div>
                  </article>
                `
              )
              .join("")}
            <div class="scheme-actions">
              <button class="dark-action" data-generate-package="true">生成报告</button>
              <button class="pill-button" data-download="PKG-MATRIX">导出报表</button>
              <button class="pill-button" data-dispatch-gap="${state.selectedGapId}">派发任务</button>
            </div>
          </aside>
        </section>
        ${renderBottomPrompt("artifacts", "直接提问：基于高风险 Gap 生成整改建议方案或责任分解表", ["生成整改行动清单", "输出管理层摘要", "导出责任分解表"])}
      </section>
      ${renderPreviewPanel()}
    `;
  }

  const penaltyTags = ["资产隔离", "操作留痕", "关联交易", "外包管理", "数据安全", "证据留存"];
  const fixedDimensions = ["时间", "地区", "监管机构", "机构类型", "业务领域", "违规类型", "处罚金额", "处罚对象", "处罚依据"];

  function renderPenalties() {
    const activeTag = state.penaltyFilter || "操作留痕";
    const filtered = data.penalties.filter((caseItem) => caseItem.tags.includes(activeTag));
    const selectedCase = getSelectedPenaltyCase(filtered) || data.penalties[0];
    const caseRows = [
      ["PEN-2025-018", "内控管理不到位、系统留痕不足", "国家金融监督管理总局上海监管局", "上海某股份制商业银行", "2025-04-28", "620万元", "内控管理 / 系统留痕", "已拆解"],
      ["PEN-2024-032", "托管资产隔离管理不到位", "国家金融监督管理总局北京监管局", "北京某城商行", "2024-11-15", "450万元", "资产隔离 / 托管业务", "待复核"],
      ["PEN-2025-041", "外包接口异常告警不完整", "国家金融监督管理总局广东监管局", "广州某信托有限责任公司", "2025-05-07", "320万元", "外包管理 / 系统留痕", "结构化中"]
    ];

    app.innerHTML = `
      <section class="product-page">
        ${renderProtoHeader(
          "监管处罚",
          "官方处罚事件接入、拆解、查询与分析",
          `<button class="pill-button" data-action="upload">接入数据源</button><button class="pill-button">同步官方数据</button><button class="pill-button">导出分析</button><button class="pill-button status-action">官方接口已同步 · 今日 09:30</button>`
        )}
        ${renderProtoKpis([
          { label: "处罚事件", value: "38,426", delta: "较上月 ↑ 8.6%", icon: "file-text", tint: "green" },
          { label: "本月新增", value: "312", delta: "较上月 ↑ 12.4%", icon: "workflow", tint: "blue" },
          { label: "已结构化", value: "36,980", delta: "结构化率 96.2%", icon: "shield", tint: "green" },
          { label: "涉及机构", value: "1,204", delta: "较上月 ↑ 5.1%", icon: "book-open", tint: "violet" },
          { label: "累计罚没金额", value: "28.6亿", delta: "较上月 ↑ 10.3%", icon: "scale", tint: "amber" },
          { label: "高频违规主题", value: "18", delta: "较上月 +2", icon: "file-search", tint: "rose" }
        ])}
        <section class="proto-card penalty-filter-card">
          <div class="filter-row">
            <input class="filter-input wide" placeholder="搜索处罚对象、文号、监管机构、违规事实..." />
            <button class="pill-button">清空</button>
            <button class="send-button search-action">查询</button>
            <button class="pill-button">保存视图</button>
          </div>
          <div class="dimension-grid">
            ${fixedDimensions
              .slice(0, 8)
              .map((dimension) => `<button class="filter-select ${dimension === state.selectedPenaltyDimension ? "active" : ""}" data-dimension="${dimension}">${dimension} <span>全部⌄</span></button>`)
              .join("")}
          </div>
          <div class="custom-tags">
            <strong>自定义维度</strong>
            ${penaltyTags
              .slice(0, 3)
              .map((tag) => `<button class="tag-chip ${tag === activeTag ? "active" : ""}" data-penalty-tag="${tag}">${tag} ×</button>`)
              .join("")}
            <button class="pill-button">+ 添加标签/维度</button>
          </div>
        </section>
        <section class="penalty-split">
          <section class="proto-card">
            <table class="prototype-table">
              <thead>
                <tr>
                  <th>处罚事件</th>
                  <th>监管机构</th>
                  <th>处罚对象</th>
                  <th>发布时间 ↓</th>
                  <th>处罚金额</th>
                  <th>违规主题</th>
                  <th>拆解状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                ${caseRows
                  .map(
                    ([id, title, regulator, target, date, amount, theme, status], index) => `
                      <tr class="${index === 0 ? "active-row" : ""}" data-penalty-case="${data.penalties[index]?.id || selectedCase?.id}">
                        <td><strong>${id}</strong><small>${title}</small></td>
                        <td>${regulator}</td>
                        <td>${target}</td>
                        <td>${date}</td>
                        <td>${amount}</td>
                        <td>${theme}</td>
                        <td><span class="badge ${status === "已拆解" ? "low" : status === "待复核" ? "medium" : ""}">${status}</span></td>
                        <td><button class="pill-button">查看拆解</button><button class="pill-button" data-route="gap">关联 Gap</button></td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
            <div class="table-footer">共 38,426 条 <span>20 条/页</span> <button class="tag-chip active">1</button><button class="tag-chip">2</button><button class="tag-chip">3</button><button class="tag-chip">1922</button></div>
          </section>
          <aside class="detail-drawer-v2">
            <div class="drawer-head"><strong>PEN-2025-018　内控管理不到位、系统留痕不足</strong><button class="pill-button">×</button></div>
            <dl class="penalty-detail-list">
              <dt>处罚对象</dt><dd>上海某股份制商业银行</dd>
              <dt>违规事实</dt><dd>内控制度执行不到位，未完整记录关键操作行为，系统留痕不足，无法有效追溯与核查。</dd>
              <dt>处罚依据</dt><dd>《商业银行内部控制指引》第十七条；《银行业金融机构数据治理指引》。</dd>
              <dt>罚没金额</dt><dd>罚款 600万元，没收违法所得 20万元，合计 <strong class="risk-high">620万元</strong></dd>
              <dt>相关业务</dt><dd>资产托管、账户管理、估值核算</dd>
              <dt>风险标签</dt><dd><span class="badge low">操作留痕</span> <span class="badge low">内控管理</span> <span class="badge low">托管业务</span></dd>
              <dt>制度启示</dt><dd>需完善操作日志留存规则，明确留痕范围与保存期限，强化系统审计与监控机制。</dd>
            </dl>
          </aside>
        </section>
        ${state.penaltyAnswer ? `<section class="proto-answer">${state.penaltyAnswer}</section>` : ""}
        ${renderBottomPrompt("penalties", "直接提问：近三年托管相关处罚主要集中在哪些问题？", ["按地区汇总处罚金额", "找出操作留痕相关案例", "这些处罚对制度修订有什么启示？"])}
      </section>
    `;
  }

  function bindCommonEvents() {
    app.querySelectorAll("[data-route]").forEach((button) => {
      button.addEventListener("click", () => setRoute(button.dataset.route));
    });

    app.querySelectorAll("[data-question]").forEach((button) => {
      button.addEventListener("click", () => renderComposerQuestion(button.dataset.question));
    });

    app.querySelectorAll("[data-toggle-history]").forEach((button) => {
      button.addEventListener("click", () => {
        state.historyCollapsed = !state.historyCollapsed;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-model-select]").forEach((select) => {
      select.addEventListener("change", () => {
        state.selectedModel = select.value;
        state.lastActionNotice = `当前调用模型已切换为 ${select.value}。`;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-start-demo]").forEach((button) => {
      button.addEventListener("click", () => {
        startConversation(data.demoPrompt);
      });
    });

    app.querySelectorAll("[data-action='upload']").forEach((button) => {
      button.addEventListener("click", () => {
        alert("演示上传：文件解析入口已预留，本 Demo 使用托管业务样例数据继续演示。");
      });
    });

    const composer = app.querySelector("[data-composer]");
    if (composer) {
      composer.addEventListener("submit", (event) => {
        event.preventDefault();
        const prompt = new FormData(composer).get("prompt") || state.currentPrompt || data.demoPrompt;
        startConversation(prompt);
      });
    }

    app.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeEvidenceTab = button.dataset.tab;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-download]").forEach((button) => {
      button.addEventListener("click", () => downloadArtifact(button.dataset.download));
    });

    app.querySelectorAll("[data-preview]").forEach((button) => {
      button.addEventListener("click", () => previewArtifact(button.dataset.preview));
    });

    app.querySelectorAll("[data-close-preview]").forEach((button) => {
      button.addEventListener("click", closePreview);
    });

    app.querySelectorAll("[data-gap]").forEach((button) => {
      button.addEventListener("click", () => openGap(button.dataset.gap, button.dataset.clause));
    });

    app.querySelectorAll("[data-clause]").forEach((button) => {
      button.addEventListener("click", () => selectClause(button.dataset.clause));
    });

    app.querySelectorAll("[data-view-penalties]").forEach((button) => {
      button.addEventListener("click", () => {
        const gap = data.gaps.find((item) => item.id === button.dataset.viewPenalties);
        if (gap) openPenaltyContextFromGap(gap);
      });
    });

    app.querySelectorAll("[data-penalty-tag]").forEach((button) => {
      button.addEventListener("click", () => {
        state.penaltyFilter = button.dataset.penaltyTag;
        state.selectedPenaltyCaseId = getPenaltyByTag(state.penaltyFilter)?.id || null;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-dimension]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedPenaltyDimension = button.dataset.dimension;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-penalty-case]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedPenaltyCaseId = button.dataset.penaltyCase;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-generate-draft]").forEach((button) => {
      button.addEventListener("click", generateDraftAndRoute);
    });

    app.querySelectorAll("[data-dispatch-gap]").forEach((button) => {
      button.addEventListener("click", () => dispatchGapTask(button.dataset.dispatchGap || state.selectedGapId));
    });

    app.querySelectorAll("[data-generate-package]").forEach((button) => {
      button.addEventListener("click", generateDeliveryPackage);
    });

    app.querySelectorAll("[data-delivery-item]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedDeliveryItemId = button.dataset.deliveryItem;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-skill-toggle]").forEach((button) => {
      button.addEventListener("click", () => toggleExpandedSkill(button.dataset.skillToggle));
    });

    app.querySelectorAll("[data-regulation]").forEach((button) => {
      button.addEventListener("click", () => {
        const regulation = data.regulations.find((item) => item.id === button.dataset.regulation);
        state.selectedRegulationId = button.dataset.regulation;
        state.selectedRegulationClauseId = regulation?.clauses?.[0]?.id || null;
        state.regulationAnswer = "";
        saveState();
        setRoute("regulation-detail");
      });
    });

    app.querySelectorAll("[data-regulation-clause]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedRegulationClauseId = button.dataset.regulationClause;
        state.regulationAnswer = "";
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-policy]").forEach((button) => {
      button.addEventListener("click", () => {
        const policy = data.policies.find((item) => item.id === button.dataset.policy);
        state.selectedPolicyId = button.dataset.policy;
        state.selectedPolicyClauseId = policy?.clauses?.[0]?.id || null;
        state.policyAnswer = buildPolicyAnswer("");
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-policy-clause]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedPolicyClauseId = button.dataset.policyClause;
        state.policyAnswer = buildPolicyAnswer("");
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-task-phase]").forEach((button) => {
      button.addEventListener("click", () => {
        state.taskPhaseFilter = button.dataset.taskPhase;
        const visible = getAllTasks().find((item) => state.taskPhaseFilter === "全部" || item.phase === state.taskPhaseFilter);
        state.selectedTaskId = visible?.id || state.selectedTaskId;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-task]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedTaskId = button.dataset.task;
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-artifact-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.artifactTypeFilter = button.dataset.artifactFilter;
        state.artifactAnswer = buildArtifactAnswer("");
        saveState();
        render();
      });
    });

    app.querySelectorAll("[data-query-scope]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = new FormData(form).get("query") || "";
        updateModuleAnswer(form.dataset.queryScope, String(query));
      });
    });

    app.querySelectorAll("[data-quick-query]").forEach((button) => {
      button.addEventListener("click", () => updateModuleAnswer(button.dataset.quickQuery, button.dataset.query || button.textContent));
    });
  }

  function updateModuleAnswer(scope, query) {
    if (scope === "regulations") state.regulationAnswer = buildRegulationAnswer(query);
    if (scope === "policies") state.policyAnswer = buildPolicyAnswer(query);
    if (scope === "penalties") state.penaltyAnswer = buildPenaltyAnswer(query);
    if (scope === "gap") state.gapAnswer = buildGapAnswer(query);
    if (scope === "tasks") state.taskAnswer = buildTaskAnswer(query);
    if (scope === "artifacts") state.artifactAnswer = buildArtifactAnswer(query);
    saveState();
    render();
  }

  function render() {
    if (!app) return;
    if (state.route === "home") {
      renderHome();
    } else if (state.route === "conversation") {
      renderConversation();
    } else if (state.route === "workspace") {
      renderWorkspace();
    } else if (state.route === "gap") {
      renderGapAnalysis();
    } else if (state.route === "penalties") {
      renderPenalties();
    } else if (state.route === "regulations") {
      renderRegulationsCenter();
    } else if (state.route === "regulation-detail") {
      renderRegulationDetail();
    } else if (state.route === "policies") {
      renderPoliciesCenter();
    } else if (state.route === "tasks") {
      renderTasksCenter();
    } else if (state.route === "artifacts") {
      renderArtifactsCenter();
    } else {
      app.innerHTML = `<section class="boot-screen"><p>${state.route}</p></section>`;
    }
    bindCommonEvents();
  }

  loadState();
  if (!state.selectedPenaltyCaseId) {
    state.selectedPenaltyCaseId = getPenaltyByTag(state.penaltyFilter)?.id || null;
  }
  render();

  window.RegInsightApp = {
    state,
    setRoute,
    resetDemoState,
    render
  };
})();
