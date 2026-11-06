// Studio-specific enhancements. Shared tabs, language, copy and menu stay in shared.js.
const root = document.documentElement;
const dialog = document.querySelector("[data-studio-media-dialog]");
const dialogImage = document.querySelector("[data-studio-dialog-image]");
const dialogTitle = document.getElementById("s-media-dialog-title");
const sizeButton = document.querySelector("[data-studio-size-toggle]");
const sizeLabel = document.querySelector("[data-studio-size-label]");
const mediaScroll = document.querySelector(".s-media-scroll");
const mobileMenu = document.getElementById("mobile-nav");
const menuButton = document.querySelector(".s-header [data-menu-toggle]");
let activeMedia = null;

const isEnglish = () => root.lang.startsWith("en");
const translate = (zh, en) => (isEnglish() ? en : zh);

function updateSizeLabel() {
  const original = dialog.dataset.originalSize === "true";
  sizeButton.setAttribute("aria-pressed", String(original));
  sizeLabel.textContent = original
    ? translate("适应窗口", "Fit to window")
    : translate("原始尺寸", "Original size");
}

function updateLanguage() {
  document.title = translate(
    "pi-web-ui — 把想法，做成作品。",
    "pi-web-ui — Good ideas. Made real.",
  );
  document.querySelector("meta[name='description']").content = translate(
    "pi-web-ui，本地运行的开源 AI 编程工作台。把对话、文件、终端、Git 和智能体协作，放进你的创作日常。",
    "pi-web-ui, a local, open-source AI coding workspace. Bring conversations, files, a terminal, Git and bot collaboration into your everyday work.",
  );
  document.querySelectorAll("[data-studio-label-zh]").forEach((element) => {
    element.setAttribute(
      "aria-label",
      translate(element.dataset.studioLabelZh, element.dataset.studioLabelEn),
    );
  });
  document.querySelectorAll("[data-studio-alt-zh]").forEach((element) => {
    element.alt = translate(
      element.dataset.studioAltZh,
      element.dataset.studioAltEn,
    );
  });
  if (activeMedia) {
    dialogTitle.textContent = translate(
      activeMedia.dataset.studioNameZh,
      activeMedia.dataset.studioNameEn,
    );
    dialogImage.alt = activeMedia
      .closest("figure")
      .querySelector(".s-product-screenshot").alt;
  }
  updateSizeLabel();
}

if (typeof dialog.showModal === "function") {
  root.classList.add("s-enhanced");

  document.querySelectorAll("[data-studio-open-media]").forEach((button) => {
    button.addEventListener("click", () => {
      activeMedia = button;
      dialogImage.src = button.dataset.studioMediaSrc;
      dialog.dataset.originalSize = String(
        window.matchMedia("(max-width: 600px)").matches,
      );
      updateLanguage();
      dialog.showModal();
      document.body.classList.add("s-media-open");
      mediaScroll.scrollTo(0, 0);
    });
  });

  sizeButton.addEventListener("click", () => {
    dialog.dataset.originalSize = String(
      dialog.dataset.originalSize !== "true",
    );
    updateSizeLabel();
    mediaScroll.scrollTo(0, 0);
  });

  document
    .querySelector("[data-studio-close-media]")
    .addEventListener("click", () => {
      dialog.close();
    });

  // A native dialog handles Escape, focus trapping and return focus.
  dialog.addEventListener("close", () => {
    document.body.classList.remove("s-media-open");
  });

  let pointerStartedOutside = false;
  const isOutside = (event) => {
    const bounds = dialog.getBoundingClientRect();
    return (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    );
  };
  dialog.addEventListener("pointerdown", (event) => {
    pointerStartedOutside = event.target === dialog && isOutside(event);
  });
  dialog.addEventListener("click", (event) => {
    if (pointerStartedOutside && event.target === dialog && isOutside(event)) {
      dialog.close();
    }
    pointerStartedOutside = false;
  });
}

// Return to a closed mobile menu when resizing into desktop navigation.
window.matchMedia("(min-width: 841px)").addEventListener("change", (event) => {
  if (!event.matches) return;
  mobileMenu.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
});

document.addEventListener("prototype:language", updateLanguage);
updateLanguage();
