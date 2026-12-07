import { SITE_DATA } from "./site-data.js";
import { initWorkflowDemo } from "./homepage-flow.js";
import { initMediaGallery } from "./homepage-gallery.js";

const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const preference = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
let language =
  (preference("pi-site-lang") || preference("pi_site_lang")) === "en"
    ? "en"
    : "zh";
const t = (zh, en) => (language === "en" ? en : zh);
const escapeHtml = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );

function applyLanguage(next) {
  language = next;
  root.lang = next === "en" ? "en" : "zh-CN";
  try {
    localStorage.setItem("pi-site-lang", next);
    localStorage.setItem("pi_site_lang", next);
  } catch {
    /* Reading the site also works with browser storage disabled. */
  }
  $$("[data-zh][data-en]").forEach((element) => {
    element.textContent = element.dataset[next];
  });
  $$("[data-aria-zh]").forEach((element) => {
    element.setAttribute(
      "aria-label",
      next === "en" ? element.dataset.ariaEn : element.dataset.ariaZh,
    );
  });
  $$("[data-placeholder-zh]").forEach((element) => {
    element.placeholder =
      next === "en"
        ? element.dataset.placeholderEn
        : element.dataset.placeholderZh;
  });
  $$("[data-language-toggle]").forEach((button) => {
    button.textContent = next === "en" ? "中文" : "EN";
    button.setAttribute("aria-label", t("Switch to English", "切换为中文"));
  });
  document.title = t(
    "keel — 把想法，做成作品。",
    "keel — Good ideas. Made real.",
  );
  const description = t(
    "keel，本地运行的开源 AI 编程工作台。把对话、文件、终端、Git 和智能体协作，放进你的创作日常。",
    "keel, a local, open-source AI coding workspace. Bring conversations, files, a terminal, Git and bot collaboration into your everyday work.",
  );
  $('meta[name="description"]').content = description;
  $('meta[property="og:title"]').content = document.title;
  $('meta[property="og:description"]').content = description;
  document.dispatchEvent(
    new CustomEvent("site:language", { detail: { language: next } }),
  );
  if (searchDialog.open) renderSearch();
}

function activateTab(container, tab, focus = false) {
  container.querySelectorAll("[data-tab]").forEach((button) => {
    const selected = button === tab;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  container.querySelectorAll("[data-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tab.dataset.tab;
    panel.classList.toggle("is-active", !panel.hidden);
  });
  if (focus) tab.focus();
  container.dispatchEvent(
    new CustomEvent("site:tabchange", {
      bubbles: true,
      detail: { name: tab.dataset.tab },
    }),
  );
}

$$("[data-tabs]").forEach((container) => {
  const tabs = [...container.querySelectorAll("[data-tab]")];
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.addEventListener("click", () => activateTab(container, tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft")
        next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(container, tabs[next], true);
    });
  });
  if (tabs.length)
    activateTab(
      container,
      tabs.find((tab) => tab.classList.contains("is-active")) || tabs[0],
    );
});

$$("[data-version]").forEach((element) => {
  element.textContent = `v${SITE_DATA.meta.version}`;
});
$$("[data-node-version]").forEach((element) => {
  element.textContent = `Node.js ${SITE_DATA.meta.nodeEngine.replace(/^>=/, "≥ ")}`;
});
$$("[data-plugin-count]").forEach((element) => {
  element.textContent = SITE_DATA.plugins.length;
});
$$("[data-theme-count]").forEach((element) => {
  element.textContent = SITE_DATA.themes.length;
});
$$("[data-language-toggle]").forEach((button) => {
  button.addEventListener("click", () =>
    applyLanguage(language === "zh" ? "en" : "zh"),
  );
});

const menu = $("#mobile-nav");
const menuButton = $("[data-menu-toggle]");
function closeMenu(restoreFocus = false) {
  if (menu.hidden) return;
  menu.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
  if (restoreFocus) menuButton.focus();
}
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
matchMedia("(min-width: 841px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const copyStatus = $("#copy-status");
let copyTimer;
async function copyCommand(command) {
  try {
    await navigator.clipboard.writeText(command);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = command;
    input.readOnly = true;
    input.className = "home-copy-fallback";
    document.body.append(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    return copied;
  }
}
$$("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const copied = await copyCommand(button.dataset.copy);
    copyStatus.textContent = copied
      ? t("安装命令已复制", "Install command copied")
      : t("请选中命令复制", "Select and copy the command");
    copyStatus.hidden = false;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyStatus.hidden = true;
    }, 2200);
  });
});

const searchDialog = $("#search-dialog");
const searchInput = $("#global-search-input");
const searchResults = $("#global-search-results");
let searchEntries;
let searchLoad;
let searchRevision = 0;
function plain(html = "") {
  return new DOMParser()
    .parseFromString(html, "text/html")
    .body.textContent.replace(/\s+/g, " ")
    .trim();
}
async function getSearchEntries() {
  if (searchEntries) return searchEntries;
  searchLoad ||= import("./docs-data.js").catch((error) => {
    searchLoad = undefined;
    throw error;
  });
  const { DOCS_CHAPTERS } = await searchLoad;
  searchEntries = DOCS_CHAPTERS.map((chapter) => ({
    type: "guide",
    id: chapter.id,
    title: chapter.navTitle || chapter.title,
    titleEn: chapter.navTitleEn || chapter.titleEn,
    summary: chapter.summary,
    summaryEn: chapter.summaryEn,
    haystack: [
      chapter.id,
      chapter.title,
      chapter.titleEn,
      chapter.summary,
      chapter.summaryEn,
      plain(chapter.contentZh),
      plain(chapter.contentEn),
    ]
      .join(" ")
      .toLowerCase(),
    href: `./docs.html#${chapter.id}`,
  }));
  // New chapters own these catalog entries: land on the chapter that
  // documents them instead of a generic list.
  const toolChapter = {
    browser_page: "mcp-and-browser",
    browser_script: "builtin-browser-and-vault",
    browser_design: "builtin-browser-and-vault",
    skill: "skills-and-tool-visibility",
    load_tools: "skills-and-tool-visibility",
    tool_search: "skills-and-tool-visibility",
    mcp_manage: "mcp-and-browser",
  };
  for (const [type, items, route] of [
    ["tool", SITE_DATA.toolsCatalog, "tools-and-markers"],
    ["plugin", SITE_DATA.plugins, "plugins-marketplace"],
    ["theme", SITE_DATA.themes, "ui-customization-and-export"],
    ["config", SITE_DATA.cliFlags || [], "cli-and-env"],
  ]) {
    for (const item of items) {
      const title = item.name || item.flag || item.id;
      const summary = item.description || item.desc || item.label || "";
      const targetRoute = (type === "tool" && toolChapter[item.name]) || route;
      searchEntries.push({
        type,
        id: item.id || item.flag || title,
        title,
        titleEn: item.nameEn || title,
        summary,
        summaryEn: item.descriptionEn || item.descEn || summary,
        haystack: [
          title,
          item.nameEn,
          item.id,
          item.flag,
          item.env,
          summary,
          item.descriptionEn,
          item.descEn,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
        href: `./docs.html#${targetRoute}`,
      });
    }
  }
  return searchEntries;
}
async function renderSearch() {
  const revision = ++searchRevision;
  const query = searchInput.value.toLowerCase().trim();
  searchResults.setAttribute("aria-busy", "true");
  let entries;
  try {
    entries = await getSearchEntries();
  } catch {
    if (revision !== searchRevision) return;
    searchResults.removeAttribute("aria-busy");
    $("#home-search-status").textContent = t(
      "暂时无法读取指南，请重新打开搜索或进入文档中心。",
      "Could not load the guides. Reopen search or visit the documentation.",
    );
    return;
  }
  if (revision !== searchRevision) return;
  searchResults.removeAttribute("aria-busy");
  const starts = [
    "installation",
    "quick-ask-and-quiet-mode",
    "chat-and-sessions",
    "builtin-browser-and-vault",
    "terminal-and-bash",
    "skills-and-tool-visibility",
    "devices-and-remote-desktop",
    "voice-and-canvas-automation",
    "canvas-guide",
    "groups-guide",
  ];
  const matches = query
    ? entries
        .filter((entry) =>
          query.split(/\s+/).every((word) => entry.haystack.includes(word)),
        )
        .sort(
          (a, b) =>
            Number(
              b.title.toLowerCase().includes(query) ||
                b.titleEn.toLowerCase().includes(query),
            ) -
            Number(
              a.title.toLowerCase().includes(query) ||
                a.titleEn.toLowerCase().includes(query),
            ),
        )
    : starts
        .map((id) =>
          entries.find((entry) => entry.type === "guide" && entry.id === id),
        )
        .filter(Boolean);
  const labels = {
    guide: t("指南", "Guide"),
    tool: t("工具", "Tool"),
    plugin: t("插件", "Plugin"),
    theme: t("主题", "Theme"),
    config: t("配置", "Configuration"),
  };
  searchResults.innerHTML = matches
    .slice(0, 12)
    .map(
      (entry) =>
        `<a class="home-search-result" href="${escapeHtml(entry.href)}"><span class="home-search-result-type">${labels[entry.type]}</span><strong>${escapeHtml(language === "en" ? entry.titleEn : entry.title)}</strong><p>${escapeHtml((language === "en" ? entry.summaryEn : entry.summary) || "")}</p><span class="home-search-arrow" aria-hidden="true">↗</span></a>`,
    )
    .join("");
  $("#home-search-status").textContent = query
    ? matches.length
      ? t(
          `找到 ${matches.length} 项结果，显示前 ${Math.min(matches.length, 12)} 项`,
          `${matches.length} results; showing ${Math.min(matches.length, 12)}`,
        )
      : t("没有找到结果，试试其他关键词。", "No results. Try another term.")
    : t(
        "常用指南 · ↑ ↓ 选择，Enter 打开",
        "Popular guides · ↑ ↓ to select, Enter to open",
      );
}
function openSearch() {
  closeMenu();
  if (!searchDialog.open) searchDialog.showModal();
  renderSearch();
  searchInput.focus();
  searchInput.select();
}
$$("[data-open-search]").forEach((button) => {
  button.addEventListener("click", openSearch);
});
searchInput.addEventListener("input", renderSearch);
searchDialog.addEventListener("keydown", (event) => {
  const results = [...searchResults.querySelectorAll("a")];
  if (!results.length) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const current = results.indexOf(document.activeElement);
    const next =
      event.key === "ArrowDown"
        ? (current + 1) % results.length
        : (current - 1 + results.length) % results.length;
    results[next].focus();
  } else if (event.key === "Enter" && document.activeElement === searchInput) {
    event.preventDefault();
    results[0].click();
  }
});
searchResults.addEventListener("click", (event) => {
  if (event.target.closest("a")) searchDialog.close();
});
searchDialog.addEventListener("click", (event) => {
  const box = searchDialog.getBoundingClientRect();
  if (
    event.target === searchDialog &&
    (event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom)
  )
    searchDialog.close();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape" && !searchDialog.open) closeMenu(true);
});
const isApple = /Mac|iPhone|iPad/.test(navigator.platform);
$(".home-search-trigger kbd").textContent = isApple ? "⌘ K" : "Ctrl K";

$("#demo-video").addEventListener("toggle", (event) => {
  if (!event.currentTarget.open)
    event.currentTarget.querySelector("video").pause();
});

applyLanguage(language);
initWorkflowDemo($("#flow-demo"));
initMediaGallery();
root.classList.add("js-ready");
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  $$("[data-reveal]").forEach((element) => observer.observe(element));
} else {
  $$("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
}
