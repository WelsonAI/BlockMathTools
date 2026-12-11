(() => {
  const select = document.getElementById("languageSelect");
  const buttons = [...document.querySelectorAll("[data-ui-lang]")];
  const fullscreen = document.getElementById("mathFullscreen");
  const fullscreenLabel = fullscreen.querySelector(".fullscreen-label");
  const modeLabel = document.getElementById("mathLabModeTab");
  const trayLabel = document.getElementById("mathLabTrayTitle");
  const visualLabel = document.getElementById("mathLabVisualHeading");
  const tool = document.querySelector(".tool");
  const zoomOut = document.querySelector(".lab-zoom-out");
  const zoomIn = document.querySelector(".lab-zoom-in");
  const zoomValue = document.querySelector(".lab-zoom-value");
  const zoomSteps = [1, 1.25, 1.5];
  let zoomIndex = 0;
  const labels = {
    en: { full: "Full screen", exit: "Exit full screen", mode: "Free Blocks", tray: "Choose a block", visual: "Move blocks to build a number." },
    zh: { full: "全屏", exit: "退出全屏", mode: "自由摆积木", tray: "选择积木", visual: "自己移动积木，组成数字。" },
    bm: { full: "Skrin penuh", exit: "Keluar skrin penuh", mode: "Blok Bebas", tray: "Pilih blok", visual: "Alihkan blok untuk membina nombor." }
  };

  function refresh() {
    const lang = labels[select.value] ? select.value : "en";
    buttons.forEach(button => {
      const active = button.dataset.uiLang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
      button.disabled = select.disabled;
    });
    fullscreenLabel.textContent = document.fullscreenElement ? labels[lang].exit : labels[lang].full;
    fullscreen.setAttribute("aria-label", fullscreenLabel.textContent);
    modeLabel.textContent = labels[lang].mode;
    trayLabel.textContent = labels[lang].tray;
    visualLabel.textContent = labels[lang].visual;
    fullscreen.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement)));
    document.body.classList.toggle("lab-fullscreen", Boolean(document.fullscreenElement));
    const headings = {
      en: ["Try it yourself!", "Place Value Blocks Lab", "Free numbers"],
      zh: ["动手试试！", "位值积木探索室", "自由数字"],
      bm: ["Cuba sendiri!", "Makmal Blok Nilai Tempat", "Nombor bebas"]
    }[lang];
    document.querySelector('[data-lab-copy="eyebrow"]').textContent = headings[0];
    document.querySelector('[data-lab-copy="title"]').textContent = headings[1];
    document.querySelector('[data-lab-copy="badge"]').textContent = headings[2];
  }

  function updateZoom() {
    const factor = zoomSteps[zoomIndex];
    tool.style.setProperty("--lab-zoom", factor);
    zoomValue.textContent = Math.round(factor * 100) + "%";
    zoomOut.disabled = zoomIndex === 0;
    zoomIn.disabled = zoomIndex === zoomSteps.length - 1;
    window.setLabBlockZoom?.(factor);
  }
  zoomOut.addEventListener("click", () => { zoomIndex = Math.max(0, zoomIndex - 1); updateZoom(); });
  zoomIn.addEventListener("click", () => { zoomIndex = Math.min(zoomSteps.length - 1, zoomIndex + 1); updateZoom(); });

  buttons.forEach(button => button.addEventListener("click", () => {
    if (select.disabled) return;
    select.value = button.dataset.uiLang;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }));
  new MutationObserver(refresh).observe(select, { attributes: true, attributeFilter: ["disabled"] });
  select.addEventListener("change", refresh);
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* The host may block fullscreen. */ }
    refresh();
  });
  document.addEventListener("fullscreenchange", refresh);
  updateZoom();
  refresh();
})();
