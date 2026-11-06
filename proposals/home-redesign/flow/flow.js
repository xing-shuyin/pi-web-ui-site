const demo = document.querySelector("#flow-demo");
const nodes = [...demo.querySelectorAll("[data-node]")];
const order = ["brief", "plan", "build", "review", "human"];
const durations = [900, 1300, 1700, 1300];
const play = demo.querySelector("[data-play]");
const inspector = demo.querySelector("#flow-inspector");
const acceptance = demo.querySelector("[data-acceptance]");
const criteria = [...demo.querySelectorAll("[data-criterion]")];
const approve = demo.querySelector("[data-approve]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const model = {
  mode: "canvas",
  state: "idle",
  selected: "brief",
  step: 0,
  timer: null,
  remaining: durations[0],
  deadline: 0,
};

const language = () => (document.documentElement.lang === "en" ? "en" : "zh");
const t = (zh, en) => (language() === "en" ? en : zh);
const text = (selector, value) => {
  const element = demo.querySelector(selector);
  if (element.textContent !== value) element.textContent = value;
};

const roles = {
  brief: {
    name: ["需求输入", "Your idea"],
    sub: ["目标与验收标准", "Goal & criteria"],
    groupSub: ["你的目标与背景", "Your goal & context"],
    kicker: ["01 / 定义目标", "01 / THE BRIEF"],
    title: ["先说清楚，什么算完成。", "Define what done looks like."],
    description: [
      "输入需求、项目背景和验收条件，让下一位助手有据可依。",
      "Provide the request, project context and acceptance criteria for the next role.",
    ],
    type: ["输入 → 规划", "Input → plan"],
    handoff: [
      "交接：标签筛选 · 空结果提示 · 手机布局",
      "Handoff: tag filtering · empty state · mobile layout",
    ],
    groupHandoff: [
      "你在群聊说明目标，再明确 @ 规划助手。",
      "Share the goal in the group, then explicitly mention the Planner.",
    ],
  },
  plan: {
    name: ["规划助手", "Planner"],
    sub: ["拆解步骤", "Break down the task"],
    groupSub: ["@ 规划助手", "@ Planner"],
    kicker: ["02 / 拆解计划", "02 / THE PLAN"],
    title: ["把一句需求，变成具体步骤。", "Turn a request into clear steps."],
    description: [
      "梳理要改的模块、边界情况与验收条件，让开发有清楚的方向。",
      "Map affected modules, edge cases and acceptance criteria into a practical plan.",
    ],
    type: ["规划 → 开发", "Plan → build"],
    handoff: [
      "交给开发：筛选逻辑、交互状态与手机布局。",
      "To the developer: filtering logic, interaction states and mobile layout.",
    ],
    groupHandoff: [
      "检查计划后，把任务与计划交给 @ 开发助手。",
      "Review the plan, then pass it with the task to the Developer.",
    ],
  },
  build: {
    name: ["开发助手", "Developer"],
    sub: ["实现标签筛选", "Build tag filtering"],
    groupSub: ["@ 开发助手", "@ Developer"],
    kicker: ["03 / 实现需求", "03 / THE BUILD"],
    title: [
      "在项目里，把计划变成改动。",
      "Make the plan real in your project.",
    ],
    description: [
      "按配置的项目路径、引擎和工具权限执行任务，留下可检查的改动。",
      "Work with the configured project, engine and tool permissions. Leave changes to inspect.",
    ],
    type: ["开发 → 审查", "Build → review"],
    handoff: [
      "交给审查：改动说明、涉及文件与检查记录。",
      "To the reviewer: the change summary, affected files and check records.",
    ],
    groupHandoff: [
      "把实际改动与检查记录交给 @ 审查助手。",
      "Pass the actual changes and check records to the Reviewer.",
    ],
  },
  review: {
    name: ["审查助手", "Reviewer"],
    sub: ["核对改动与检查", "Inspect the changes"],
    groupSub: ["@ 审查助手", "@ Reviewer"],
    kicker: ["04 / 核对结果", "04 / THE CHECK"],
    title: [
      "先检查，再把决定交给你。",
      "Check the work. Bring it back to you.",
    ],
    description: [
      "对照需求核对改动和检查记录。助手的审查意见，仍需结合实际结果判断。",
      "Check changes and recorded checks against the request. Assess the advice against actual results.",
    ],
    type: ["审查 → 人工验收", "Review → your decision"],
    handoff: [
      "交给你：验收清单、审查意见与待检查的结果。",
      "To you: acceptance criteria, review notes and the result to inspect.",
    ],
    groupHandoff: [
      "审查意见回到群聊，待你检查结果并决定是否验收。",
      "Review notes return to the group. You inspect the result and decide whether to accept it.",
    ],
  },
  human: {
    name: ["你来验收", "Your review"],
    sub: ["最后一棒，交给你", "The final call is yours"],
    groupSub: ["你是小组的一员", "You are part of the team"],
    kicker: ["05 / 人工确认", "05 / YOUR DECISION"],
    title: ["由你确认，才算交付。", "Your approval completes the handoff."],
    description: [
      "检查标签筛选、空结果提示与手机布局。示例会停在这里，等你明确确认。",
      "Inspect filtering, the empty state and mobile layout. The example pauses here for your decision.",
    ],
    type: ["人工验收", "Human approval"],
    handoff: [
      "代码验收后，仍需检查差异、验证并单独确认合并。",
      "Code still needs diff review, validation and a separate, explicit merge confirmation.",
    ],
    groupHandoff: [
      "在交付中检查结果；验收与合并是分别确认的步骤。",
      "Inspect the delivery. Acceptance and merging are separate, explicit decisions.",
    ],
  },
};

function localize(pair) {
  return language() === "en" ? pair[1] : pair[0];
}

function nodeStatus(id) {
  const index = order.indexOf(id);
  if (model.state === "complete") return "done";
  if (model.state === "idle") return index === 0 ? "ready" : "idle";
  if (model.state === "waiting") return id === "human" ? "waiting" : "done";
  if (index < model.step) return "done";
  if (index === model.step)
    return model.state === "paused" ? "paused" : "running";
  return "idle";
}

function statusLabel(status, id) {
  if (status === "done") return t("完成", "Done");
  if (status === "running") return t("进行中", "Working");
  if (status === "paused") return t("已暂停", "Paused");
  if (status === "waiting") return t("等你确认", "Your call");
  if (id === "human") return t("人工确认", "Human");
  if (status === "ready") return t("已就绪", "Ready");
  return t("待接力", "Next");
}

function renderInspector() {
  const role = roles[model.selected];
  inspector.dataset.inspector = model.selected;
  text("[data-inspector-kicker]", localize(role.kicker));
  text("[data-inspector-title]", localize(role.title));
  text("[data-inspector-description]", localize(role.description));
  text("[data-inspector-type]", localize(role.type));
  text(
    "[data-inspector-handoff]",
    localize(model.mode === "groups" ? role.groupHandoff : role.handoff),
  );

  const isHuman = model.selected === "human";
  acceptance.hidden = !(isHuman && model.state === "waiting");
  if (isHuman && model.state === "waiting") {
    text(
      "[data-inspector-description]",
      t(
        "这轮示例已停止。逐项勾选检查清单，再由你确认示例验收。",
        "This example is paused. Check each criterion, then explicitly accept the example.",
      ),
    );
  } else if (isHuman && model.state === "complete") {
    text(
      "[data-inspector-title]",
      t("已确认验收，决定由你做出。", "Accepted. You made the final call."),
    );
    text(
      "[data-inspector-description]",
      t(
        "本轮示例结束。实际代码交付仍需检查差异、验证并单独确认合并。",
        "The example is complete. Real code deliveries still need diff review, validation and explicit merging.",
      ),
    );
  }
  approve.disabled = !criteria.every((input) => input.checked);
}

function render() {
  demo.dataset.mode = model.mode;
  demo.dataset.state = model.state;
  demo.dataset.stage =
    model.state === "waiting" || model.state === "complete"
      ? "human"
      : order[model.step];
  demo.dataset.selected = model.selected;

  for (const node of nodes) {
    const id = node.dataset.node;
    const role = roles[id];
    const status = nodeStatus(id);
    const label = statusLabel(status, id);
    node.dataset.status = status;
    node.classList.toggle("is-selected", id === model.selected);
    node.setAttribute("aria-pressed", String(id === model.selected));
    node.setAttribute("aria-label", `${localize(role.name)} · ${label}`);
    node.querySelector("[data-node-title]").textContent = localize(role.name);
    node.querySelector("[data-node-sub]").textContent = localize(
      model.mode === "groups" ? role.groupSub : role.sub,
    );
    node.querySelector("[data-node-status]").textContent = label;
  }

  demo.querySelectorAll("[data-edge]").forEach((edge) => {
    const status = nodeStatus(edge.dataset.edge);
    edge.classList.toggle("is-complete", status === "done");
    edge.classList.toggle(
      "is-current",
      status === "running" || status === "waiting",
    );
  });

  let buttonLabel = t("播放协作示例", "Play example");
  let runLabel = t("示意数据 · 不执行代码", "Illustration · no code runs");
  let icon = "#i-play";
  if (model.state === "running") {
    buttonLabel = t("暂停示例", "Pause example");
    runLabel = `${localize(roles[order[model.step]].name)} · ${t("示例进行中", "example running")}`;
    icon = "#i-pause";
  } else if (model.state === "paused") {
    buttonLabel = t("继续示例", "Resume example");
    runLabel = t("示例已暂停 · 可继续或重置", "Paused · resume or reset");
  } else if (model.state === "waiting") {
    buttonLabel = t("查看验收", "Review example");
    runLabel = t(
      "等待你确认 · 不会自动继续",
      "Your approval needed to continue",
    );
    icon = "#i-human";
  } else if (model.state === "complete") {
    buttonLabel = t("再看一遍", "Play again");
    runLabel = t(
      "示例已验收 · 合并需另行确认",
      "Accepted · merging is a separate step",
    );
    icon = "#i-reset";
  }
  text("[data-play-label]", buttonLabel);
  text("[data-run-label]", runLabel);
  play.querySelector("use").setAttribute("href", icon);
  play.setAttribute("aria-label", buttonLabel);
  renderInspector();
}

function clearTimer() {
  if (model.timer !== null) window.clearTimeout(model.timer);
  model.timer = null;
}

function schedule() {
  clearTimer();
  model.deadline = performance.now() + model.remaining;
  model.timer = window.setTimeout(() => {
    model.timer = null;
    if (model.state !== "running") return;
    if (model.step === durations.length - 1) {
      model.state = "waiting";
      model.selected = "human";
      render();
      return;
    }
    model.step += 1;
    model.selected = order[model.step];
    model.remaining = durations[model.step];
    render();
    schedule();
  }, model.remaining);
}

function reset(state = "idle") {
  clearTimer();
  model.state = state;
  model.step = 0;
  model.selected = "brief";
  model.remaining = durations[0];
  for (const input of criteria) input.checked = false;
  render();
}

function pause() {
  if (model.state !== "running") return;
  model.remaining = Math.max(1, model.deadline - performance.now());
  clearTimer();
  model.state = "paused";
  render();
}

play.addEventListener("click", () => {
  if (model.state === "running") {
    pause();
  } else if (model.state === "paused") {
    model.state = "running";
    render();
    schedule();
  } else if (model.state === "waiting") {
    model.selected = "human";
    render();
    (criteria.find((input) => !input.checked) || approve).focus();
  } else {
    reset("running");
    schedule();
  }
});

demo.querySelector("[data-reset]").addEventListener("click", () => reset());

for (const node of nodes) {
  node.addEventListener("click", () => {
    model.selected = node.dataset.node;
    render();
  });
  node.addEventListener("keydown", (event) => {
    const index = order.indexOf(node.dataset.node);
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % order.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index + order.length - 1) % order.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = order.length - 1;
    else return;
    event.preventDefault();
    nodes[next].click();
    nodes[next].focus();
  });
}

for (const input of criteria) input.addEventListener("change", renderInspector);
approve.addEventListener("click", () => {
  if (model.state !== "waiting" || !criteria.every((input) => input.checked))
    return;
  model.state = "complete";
  model.selected = "human";
  render();
  // The acceptance control is now hidden; leave keyboard focus on the replay control.
  play.focus({ preventScroll: true });
});

demo.addEventListener("prototype:tabchange", (event) => {
  if (event.target !== demo) return;
  model.mode = event.detail.name;
  render();
});

function updateAccessibleLanguage() {
  for (const element of document.querySelectorAll(
    "[data-aria-zh][data-aria-en]",
  )) {
    element.setAttribute(
      "aria-label",
      language() === "en" ? element.dataset.ariaEn : element.dataset.ariaZh,
    );
  }
  for (const element of document.querySelectorAll(
    "[data-alt-zh][data-alt-en]",
  )) {
    element.alt =
      language() === "en" ? element.dataset.altEn : element.dataset.altZh;
  }
  document.title = t(
    "pi-web-ui — 一个想法，协作成真。",
    "pi-web-ui — One idea. In full flow.",
  );
  document.querySelector('meta[name="description"]').content = t(
    "pi-web-ui：本地、开源的 AI 编码工作台。把一个想法交给有分工的智能体，在画布与群组中协作，由你确认交付。",
    "pi-web-ui is a local, open-source AI coding workspace. Coordinate agents on a canvas or in groups, and approve the result yourself.",
  );
}

const dialog = document.querySelector(".flow-image-dialog");
const dialogImage = dialog.querySelector("[data-dialog-image]");
let imageSource = null;
let imageTrigger = null;

function updateDialog() {
  if (!imageSource) return;
  dialog.querySelector("[data-dialog-caption]").textContent =
    imageSource === "git"
      ? t("真实工作台 / Git 变更", "Actual workspace / Git changes")
      : t("真实工作台 / 终端", "Actual workspace / Terminal");
  const source = document.querySelector(
    `[data-screenshot="${imageSource}"] img`,
  );
  dialogImage.alt = source.alt;
}

for (const trigger of document.querySelectorAll("[data-screenshot]")) {
  trigger.addEventListener("click", () => {
    imageTrigger = trigger;
    imageSource = trigger.dataset.screenshot;
    dialogImage.src = trigger.querySelector("img").src;
    updateDialog();
    dialog.showModal();
    document.body.classList.add("flow-modal-open");
  });
}

dialog
  .querySelector("[data-dialog-close]")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("flow-modal-open");
  imageTrigger?.focus({ preventScroll: true });
});

document.addEventListener("prototype:language", () => {
  updateAccessibleLanguage();
  updateDialog();
  render();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
window.addEventListener("pagehide", () => {
  pause();
  clearTimer();
});

// CSS owns all spatial motion; progress remains explicit and user initiated.
function updateMotionPreference() {
  demo.dataset.motion = reducedMotion.matches ? "reduced" : "full";
}
reducedMotion.addEventListener("change", updateMotionPreference);
updateMotionPreference();
updateAccessibleLanguage();
render();
