// Native image dialog shared by the real workspace, canvas, and engine product views.
export function initMediaGallery() {
  const root = document.documentElement;
  const dialog = document.querySelector("[data-studio-media-dialog]");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const image = dialog.querySelector("[data-studio-dialog-image]");
  const title = document.getElementById("s-media-dialog-title");
  const sizeButton = dialog.querySelector("[data-studio-size-toggle]");
  const sizeLabel = dialog.querySelector("[data-studio-size-label]");
  const mediaScroll = dialog.querySelector(".s-media-scroll");
  let activeMedia;
  const t = (zh, en) => (root.lang.startsWith("en") ? en : zh);
  function updateLabels() {
    document.querySelectorAll("[data-studio-label-zh]").forEach((element) => {
      element.setAttribute(
        "aria-label",
        t(element.dataset.studioLabelZh, element.dataset.studioLabelEn),
      );
    });
    document.querySelectorAll("[data-studio-alt-zh]").forEach((element) => {
      element.alt = t(element.dataset.studioAltZh, element.dataset.studioAltEn);
    });
    const original = dialog.dataset.originalSize === "true";
    sizeButton.setAttribute("aria-pressed", String(original));
    sizeLabel.textContent = original
      ? t("适应窗口", "Fit to window")
      : t("原始尺寸", "Original size");
    if (activeMedia) {
      title.textContent = t(
        activeMedia.dataset.studioNameZh,
        activeMedia.dataset.studioNameEn,
      );
      image.alt = activeMedia
        .closest("figure")
        .querySelector(".s-product-screenshot").alt;
    }
  }
  root.classList.add("s-enhanced");
  document.querySelectorAll("[data-studio-open-media]").forEach((button) => {
    button.addEventListener("click", () => {
      activeMedia = button;
      image.src = button.dataset.studioMediaSrc;
      dialog.dataset.originalSize = String(
        matchMedia("(max-width: 600px)").matches,
      );
      updateLabels();
      dialog.showModal();
      document.body.classList.add("s-media-open");
      mediaScroll.scrollTo(0, 0);
    });
  });
  sizeButton.addEventListener("click", () => {
    dialog.dataset.originalSize = String(
      dialog.dataset.originalSize !== "true",
    );
    updateLabels();
    mediaScroll.scrollTo(0, 0);
  });
  dialog
    .querySelector("[data-studio-close-media]")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () =>
    document.body.classList.remove("s-media-open"),
  );
  let outside = false;
  const outsideDialog = (event) => {
    const bounds = dialog.getBoundingClientRect();
    return (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    );
  };
  dialog.addEventListener("pointerdown", (event) => {
    outside = event.target === dialog && outsideDialog(event);
  });
  dialog.addEventListener("click", (event) => {
    if (outside && event.target === dialog && outsideDialog(event))
      dialog.close();
    outside = false;
  });
  document.addEventListener("site:language", updateLabels);
  updateLabels();
}
