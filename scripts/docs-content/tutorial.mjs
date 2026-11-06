// Keep practical tutorials organized as parallel Chinese and English sections.
export function defineTutorial({ id, source, icon, zh, en }) {
  const render = ({ sections }) =>
    sections
      .map(({ id, title, html }) => `<h2 id="${id}">${title}</h2>\n${html}`)
      .join("\n\n");
  return {
    id,
    source,
    group: "collaboration",
    badge: "Tutorial",
    icon,
    navTitle: zh.title,
    navTitleEn: en.title,
    title: zh.title,
    titleEn: en.title,
    summary: zh.desc,
    summaryEn: en.desc,
    contentZh: render(zh),
    contentEn: render(en),
  };
}
