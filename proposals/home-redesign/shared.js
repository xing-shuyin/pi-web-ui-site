import { SITE_DATA } from "../../site-data.js";

const root = document.documentElement;
let language = "zh";
const t = (zh, en) => (language === "en" ? en : zh);

function applyLanguage(next) {
  language = next;
  root.lang = next === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-zh][data-en]").forEach((element) => {
    element.textContent = element.dataset[next];
  });
  document.querySelectorAll("[data-language-toggle]").forEach((button) => {
    button.textContent = next === "en" ? "中文" : "EN";
    button.setAttribute(
      "aria-label",
      next === "en" ? "切换为中文" : "Switch to English",
    );
  });
  document.dispatchEvent(
    new CustomEvent("prototype:language", { detail: { language } }),
  );
}

function activateTab(container, tab, focus = false) {
  const name = tab.dataset.tab;
  container.querySelectorAll("[data-tab]").forEach((button) => {
    const active = button === tab;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  container.querySelectorAll("[data-panel]").forEach((panel) => {
    const active = panel.dataset.panel === name;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
  if (focus) tab.focus();
  container.dispatchEvent(
    new CustomEvent("prototype:tabchange", { bubbles: true, detail: { name } }),
  );
}

document.querySelectorAll("[data-tabs]").forEach((container) => {
  const tabs = [...container.querySelectorAll("[data-tab]")];
  tabs.forEach((tab) => {
    tab.setAttribute("role", "tab");
    tab.addEventListener("click", () => activateTab(container, tab));
    tab.addEventListener("keydown", (event) => {
      let index = tabs.indexOf(tab);
      if (event.key === "ArrowRight") index = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft")
        index = (index + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") index = 0;
      else if (event.key === "End") index = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(container, tabs[index], true);
    });
  });
  if (tabs.length)
    activateTab(
      container,
      tabs.find((tab) => tab.classList.contains("is-active")) || tabs[0],
    );
});

document.querySelectorAll("[data-language-toggle]").forEach((button) => {
  button.addEventListener("click", () =>
    applyLanguage(language === "zh" ? "en" : "zh"),
  );
});

document.querySelectorAll("[data-version]").forEach((element) => {
  element.textContent = `v${SITE_DATA.meta.version}`;
});
document.querySelectorAll("[data-plugin-count]").forEach((element) => {
  element.textContent = SITE_DATA.plugins.length;
});
document.querySelectorAll("[data-theme-count]").forEach((element) => {
  element.textContent = SITE_DATA.themes.length;
});

document.querySelectorAll("[data-menu-toggle]").forEach((button) => {
  const menu = document.getElementById(button.getAttribute("aria-controls"));
  if (!menu) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  });
  menu.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.focus();
    }
  });
});

const feedback = document.createElement("div");
feedback.className = "copy-live";
feedback.setAttribute("role", "status");
feedback.hidden = true;
document.body.append(feedback);
let feedbackTimer;

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      feedback.textContent = t("安装命令已复制", "Install command copied");
    } catch {
      feedback.textContent = t(
        "请选中旁边的命令复制",
        "Select and copy the command beside this button",
      );
    }
    clearTimeout(feedbackTimer);
    feedback.hidden = false;
    feedbackTimer = setTimeout(() => (feedback.hidden = true), 2200);
  });
});

root.classList.add("js-ready");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.08 },
);
document
  .querySelectorAll("[data-reveal]")
  .forEach((element) => observer.observe(element));

const variant = document.body.dataset.variant;
if (variant && !new URLSearchParams(location.search).has("embed")) {
  const dock = document.createElement("nav");
  dock.className = "prototype-dock";
  dock.setAttribute("aria-label", "首页方案比较");
  dock.innerHTML = `<a class="dock-home" href="../index.html">方案总览 ↗</a>${[
    ["studio", "A · Studio"],
    ["mission", "B · Mission"],
    ["flow", "C · Flow"],
  ]
    .map(
      ([id, label]) =>
        `<a href="../${id}/index.html" ${variant === id ? 'aria-current="page"' : ""}>${label}</a>`,
    )
    .join(
      "",
    )}<button class="dock-close" type="button" aria-label="隐藏方案导航">×</button>`;
  dock.querySelector("button").addEventListener("click", () => dock.remove());
  document.body.append(dock);
}
applyLanguage("zh");
