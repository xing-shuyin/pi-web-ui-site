// A finite, user-started simulation. No network requests or workspace mutations.
const consoleElement = document.getElementById("mission-console");
const nodeButtons = [...consoleElement.querySelectorAll("[data-node]")];
const playButton = consoleElement.querySelector("[data-flow-play]");
const resetButton = consoleElement.querySelector("[data-flow-reset]");
const approveButton = consoleElement.querySelector("[data-flow-approve]");
const playLabel = consoleElement.querySelector("[data-play-label]");
const playIcon = consoleElement.querySelector("[data-play-icon]");
const flowNote = consoleElement.querySelector("[data-flow-note]");
const announcement = consoleElement.querySelector("[data-flow-announcement]");
let language = document.documentElement.lang === "en" ? "en" : "zh";
let phase = 0;
let selected = 0;
let running = false;
let followProgress = true;
let timer;
const translate = (pair) => pair[language === "en" ? 1 : 0];

const nodes = [
  {
    key: "input",
    id: "INPUT_01",
    title: ["需求 / 目标与边界", "Brief / goal & boundaries"],
    summary: [
      "定义目标、约束与验收标准，再交给规划节点。",
      "Define the goal, constraints and acceptance criteria for the planner.",
    ],
    artifactSummary: [
      "任务输入与验收标准",
      "Task input and acceptance criteria",
    ],
    artifacts: [
      { at: 0, file: "brief.md", status: "READY" },
      { at: 1, file: "acceptance.md", status: "READY" },
    ],
    logs: [
      {
        at: 0,
        time: "00:00",
        message: [
          "需求已就绪。点击「播放流程」开始。",
          "Brief ready. Select Play workflow to begin.",
        ],
      },
      {
        at: 1,
        time: "00:01",
        message: [
          "目标：按标签筛选待办，保留现有行为。",
          "Goal: filter to-dos by tag; preserve existing behavior.",
        ],
      },
      {
        at: 2,
        time: "00:02",
        message: [
          "验收项：标签切换、空状态、移动端布局。",
          "Criteria: tag switching, empty states and mobile layout.",
        ],
      },
    ],
  },
  {
    key: "plan",
    id: "PLANNER_02",
    title: ["规划 / 拆解与交接", "Plan / scope & handoff"],
    summary: [
      "规划 Bot 把任务拆成实现步骤，并说明下游应交付什么。",
      "The planner defines implementation steps and the expected handoff.",
    ],
    artifactSummary: [
      "交给研发与审查的步骤清单",
      "Steps for development and review",
    ],
    artifacts: [{ at: 3, file: "implementation-plan.md", status: "PREVIEW" }],
    logs: [
      {
        at: 2,
        time: "00:03",
        message: [
          "拆解：筛选状态 → 列表展示 → 空状态。",
          "Plan: filter state → list rendering → empty states.",
        ],
      },
      {
        at: 3,
        time: "00:04",
        message: [
          "交接给研发；审查按原始验收项核对。",
          "Hand off to development; review against the original criteria.",
        ],
      },
    ],
  },
  {
    key: "build",
    id: "DEVELOPER_03",
    title: ["执行 / 实现与检查", "Build / implement & check"],
    summary: [
      "研发 Bot 按计划实现，留下改动与检查记录供审查。",
      "The developer follows the plan and leaves changes and check results for review.",
    ],
    artifactSummary: [
      "示例代码产物；可在真实工作区检查 Diff",
      "Sample code artifacts; inspect the real diff in your workspace",
    ],
    artifacts: [
      { at: 4, file: "src/tag-filter.tsx", status: "PREVIEW" },
      { at: 5, file: "tests/tag-filter.test.tsx", status: "PREVIEW" },
    ],
    logs: [
      {
        at: 3,
        time: "00:05",
        message: [
          "按计划实现标签选择与列表筛选。",
          "Implement tag selection and list filtering from the plan.",
        ],
      },
      {
        at: 4,
        time: "00:06",
        message: [
          "补充无匹配结果提示与移动端布局。",
          "Add no-match feedback and mobile layout changes.",
        ],
      },
      {
        at: 5,
        time: "00:07",
        message: [
          "示例检查通过，交付改动与检查记录。",
          "Sample checks pass. Hand off changes and check notes.",
        ],
      },
    ],
  },
  {
    key: "review",
    id: "REVIEWER_04",
    title: ["审查 / 证据与人工验收", "Review / evidence & acceptance"],
    summary: [
      "审查 Bot 核对改动与验收项，最后由你检查交付并决定。",
      "The reviewer checks changes against the criteria. You inspect the delivery and decide.",
    ],
    artifactSummary: [
      "审查摘要与待确认结果",
      "Review summary and a result awaiting your decision",
    ],
    artifacts: [
      { at: 6, file: "review-summary.md", status: "PREVIEW" },
      { at: 7, file: "acceptance-record.md", status: "ACCEPTED" },
    ],
    logs: [
      {
        at: 5,
        time: "00:08",
        message: [
          "核对：标签筛选、空状态与手机布局。",
          "Check filtering, empty states and the mobile layout.",
        ],
      },
      {
        at: 6,
        time: "00:09",
        message: [
          "审查摘要已就绪，等待你确认演示验收。",
          "Review summary ready. Waiting for your demo acceptance.",
        ],
      },
      {
        at: 7,
        time: "00:10",
        message: [
          "演示验收已记录。真实代码合并仍需单独确认。",
          "Demo acceptance recorded. Real code integration requires a separate decision.",
        ],
      },
    ],
  },
];

const phases = [
  {
    node: 0,
    states: ["ready", "queued", "queued", "queued"],
    progress: 0,
    label: ["等待开始", "Ready to start"],
    note: ["由你启动，停在人工验收", "Start it. It pauses for your review."],
  },
  {
    node: 0,
    states: ["running", "queued", "queued", "queued"],
    progress: 0,
    label: ["读取需求", "Reading the brief"],
    note: ["明确目标与验收标准", "Define the goal and acceptance criteria."],
    delay: 1350,
  },
  {
    node: 1,
    states: ["complete", "running", "queued", "queued"],
    progress: 1,
    label: ["规划中", "Planning"],
    note: ["规划 Bot 正在拆解任务", "The planner is breaking down the task."],
    delay: 1750,
  },
  {
    node: 2,
    states: ["complete", "complete", "running", "queued"],
    progress: 2,
    label: ["执行中", "Building"],
    note: ["研发 Bot 接收计划并实现", "The developer implements the plan."],
    delay: 1650,
  },
  {
    node: 2,
    states: ["complete", "complete", "running", "queued"],
    progress: 2,
    label: ["检查中", "Checking"],
    note: ["保留改动与检查记录", "Keep the changes and check notes."],
    delay: 1550,
  },
  {
    node: 3,
    states: ["complete", "complete", "complete", "running"],
    progress: 3,
    label: ["审查中", "Reviewing"],
    note: ["审查 Bot 核对交付证据", "The reviewer checks delivery evidence."],
    delay: 1700,
  },
  {
    node: 3,
    states: ["complete", "complete", "complete", "waiting"],
    progress: 3,
    label: ["待你验收", "Your acceptance"],
    note: ["请检查日志与交付预览", "Inspect activity and sample artifacts."],
  },
  {
    node: 3,
    states: ["complete", "complete", "complete", "complete"],
    progress: 4,
    label: ["演示验收完成", "Demo accepted"],
    note: [
      "验收已记录，合并仍需确认",
      "Accepted; integration is a separate step.",
    ],
  },
];

const stateLabels = {
  ready: ["已接收", "Ready"],
  queued: ["待开始", "Queued"],
  complete: ["已完成", "Done"],
  waiting: ["待你验收", "Your review"],
};
const runningLabels = [
  ["读取中", "Reading"],
  ["规划中", "Planning"],
  ["执行中", "Building"],
  ["审查中", "Reviewing"],
];

function createIcon(symbol) {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  icon.classList.add("mission-icon");
  icon.setAttribute("aria-hidden", "true");
  use.setAttribute("href", `#${symbol}`);
  icon.append(use);
  return icon;
}

function renderInspector() {
  const node = nodes[selected];
  consoleElement.querySelector("[data-inspector-title]").textContent =
    translate(node.title);
  consoleElement.querySelector("[data-inspector-id]").textContent = node.id;
  consoleElement.querySelector("[data-inspector-summary]").textContent =
    translate(node.summary);
  consoleElement.querySelector("[data-artifact-summary]").textContent =
    translate(node.artifactSummary);

  const logs = node.logs.filter((entry) => entry.at <= phase);
  const logFragment = document.createDocumentFragment();
  const visibleLogs = logs.length
    ? logs
    : [
        {
          time: "--:--",
          message: [
            "节点尚未开始，等待上游交接。",
            "Not started. Waiting for the upstream handoff.",
          ],
        },
      ];
  visibleLogs.forEach((entry) => {
    const item = document.createElement("li");
    const time = document.createElement("span");
    const message = document.createElement("span");
    time.className = "mission-log-time";
    time.textContent = entry.time;
    message.textContent = translate(entry.message);
    item.append(time, message);
    logFragment.append(item);
  });
  consoleElement.querySelector("[data-node-log]").replaceChildren(logFragment);

  const artifacts = node.artifacts.filter((entry) => entry.at <= phase);
  const artifactFragment = document.createDocumentFragment();
  const visibleArtifacts = artifacts.length
    ? artifacts
    : [
        {
          file: translate(["尚未产生交付", "No artifacts yet"]),
          status: "QUEUED",
        },
      ];
  visibleArtifacts.forEach((entry) => {
    const item = document.createElement("li");
    const file = document.createElement("span");
    const status = document.createElement("span");
    file.textContent = entry.file;
    status.textContent = entry.status;
    item.append(createIcon("m-input"), file, status);
    artifactFragment.append(item);
  });
  consoleElement
    .querySelector("[data-node-artifacts]")
    .replaceChildren(artifactFragment);
}

function paint(announce = false) {
  const current = phases[phase];
  const paused = phase > 0 && phase < 6 && !running;
  const statusText = paused
    ? translate(["已暂停", "Paused"])
    : translate(current.label);
  consoleElement.querySelector("[data-run-status]").textContent = statusText;
  consoleElement.querySelector("[data-flow-progress]").textContent =
    `${String(current.progress).padStart(2, "0")} / 04`;
  consoleElement.dataset.phase = String(phase);

  nodeButtons.forEach((button, index) => {
    const state = current.states[index];
    const label =
      state === "running"
        ? runningLabels[index]
        : index === 3 && phase === 7
          ? ["已验收", "Accepted"]
          : stateLabels[state];
    const stateText = translate(label);
    button.dataset.state = state;
    button.classList.toggle("is-selected", index === selected);
    button.setAttribute("aria-pressed", String(index === selected));
    button.setAttribute(
      "aria-label",
      `${translate(nodes[index].title)} · ${stateText}`,
    );
    button.querySelector("[data-node-status]").textContent = stateText;
  });
  consoleElement
    .querySelectorAll("[data-connector]")
    .forEach((connector, index) => {
      connector.classList.toggle("is-complete", current.progress > index);
    });

  playButton.disabled = phase === 6;
  approveButton.hidden = phase !== 6;
  flowNote.hidden = phase === 6;
  flowNote.textContent = paused
    ? translate(["已暂停，可检查任一节点", "Paused. Inspect any node."])
    : translate(current.note);
  const label =
    phase === 0
      ? ["播放流程", "Play workflow"]
      : phase === 6
        ? ["等待验收", "Awaiting review"]
        : phase === 7
          ? ["重新播放", "Replay workflow"]
          : running
            ? ["暂停流程", "Pause workflow"]
            : ["继续流程", "Resume workflow"];
  playLabel.textContent = translate(label);
  playIcon.setAttribute("href", running ? "#m-pause" : "#m-play");
  renderInspector();
  if (announce)
    announcement.textContent = `${statusText}。${translate(current.note)}`;
}

function clearPlayback() {
  window.clearTimeout(timer);
  timer = undefined;
}

function scheduleNext() {
  clearPlayback();
  if (!running || phase >= 6) return;
  timer = window.setTimeout(() => {
    phase += 1;
    if (followProgress) selected = phases[phase].node;
    const focusApproval = phase === 6 && document.activeElement === playButton;
    if (phase === 6) running = false;
    paint(true);
    if (focusApproval) approveButton.focus({ preventScroll: true });
    scheduleNext();
  }, phases[phase].delay);
}

function selectNode(index, focus = false) {
  selected = index;
  followProgress = false;
  paint();
  if (focus) nodeButtons[index].focus();
}

nodeButtons.forEach((button, index) => {
  button.addEventListener("click", () => selectNode(index));
  button.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % nodes.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index + nodes.length - 1) % nodes.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = nodes.length - 1;
    else return;
    event.preventDefault();
    selectNode(next, true);
  });
});

playButton.addEventListener("click", () => {
  clearPlayback();
  if (phase === 0 || phase === 7) {
    phase = 1;
    selected = 0;
    followProgress = true;
    running = true;
  } else if (phase < 6) {
    running = !running;
  }
  paint(true);
  scheduleNext();
});

resetButton.addEventListener("click", () => {
  clearPlayback();
  phase = 0;
  selected = 0;
  running = false;
  followProgress = true;
  paint(true);
});

approveButton.addEventListener("click", () => {
  if (phase !== 6) return;
  clearPlayback();
  phase = 7;
  selected = 3;
  running = false;
  paint(true);
  // Move focus to the replay action before the acceptance button disappears.
  playButton.focus({ preventScroll: true });
});

function updateLanguageAttributes() {
  document
    .querySelectorAll("[data-aria-zh][data-aria-en]")
    .forEach((element) => {
      element.setAttribute(
        "aria-label",
        language === "en" ? element.dataset.ariaEn : element.dataset.ariaZh,
      );
    });
  document.querySelectorAll("[data-alt-zh][data-alt-en]").forEach((element) => {
    element.alt =
      language === "en" ? element.dataset.altEn : element.dataset.altZh;
  });
  document.title = translate([
    "pi-web-ui — 一个目标。一整支智能体团队。",
    "pi-web-ui — One mission. A whole team of agents.",
  ]);
}

document.addEventListener("prototype:language", (event) => {
  language = event.detail.language === "en" ? "en" : "zh";
  updateLanguageAttributes();
  paint();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden || !running) return;
  running = false;
  clearPlayback();
  paint();
});
window.addEventListener("pagehide", () => {
  clearPlayback();
  running = false;
  paint();
});
updateLanguageAttributes();
paint();
