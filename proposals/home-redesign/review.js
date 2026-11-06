const names = { studio: "Studio", mission: "Mission", flow: "Flow" };
const frame = document.getElementById("concept-frame");
const viewer = document.querySelector(".viewer-shell");
let active = "studio";

function selectVariant(variant, scroll = false) {
  if (!names[variant]) return;
  if (active !== variant) {
    frame.src = `./${variant}/index.html?embed=1`;
    active = variant;
  }
  frame.title = `${names[variant]} 首页方案交互预览`;
  document.getElementById("open-current").href = `./${variant}/index.html`;
  document.getElementById("preview-address").textContent =
    `pi-web-ui / ${variant}`;
  document.querySelectorAll("[data-choice]").forEach((button) => {
    const selected = button.dataset.choice === variant;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  if (scroll)
    document.getElementById("experience").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () =>
    selectVariant(button.dataset.open, true),
  );
});
document.querySelectorAll("[data-choice]").forEach((button) => {
  button.addEventListener("click", () => selectVariant(button.dataset.choice));
});
document.querySelectorAll("[data-viewport]").forEach((button) => {
  button.addEventListener("click", () => {
    viewer.dataset.mode = button.dataset.viewport;
    document.querySelectorAll("[data-viewport]").forEach((other) => {
      const selected = other === button;
      other.classList.toggle("is-selected", selected);
      other.setAttribute("aria-pressed", String(selected));
    });
    document.getElementById("viewport-label").textContent =
      button.dataset.viewport === "mobile"
        ? "390px · Mobile"
        : "Responsive preview";
  });
});
