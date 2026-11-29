const THEME_LABELS = {
  fairy: "Fairy",
  matcha: "Matcha",
  "warm-calm": "Warm Calm",
  slate: "Slate",
  dark: "Dark",
};

function createThemeDropdownHTML(themes, activeTheme) {
  const optionsHTML = themes
    .map((themeKey) => {
      const label = THEME_LABELS[themeKey] || themeKey;
      const isActive = themeKey === activeTheme ? "is-active" : "";
      return `
        <button
          type="button"
          class="modal-project-option theme-option-item ${isActive}"
          data-theme-value="${themeKey}"
        >
          <span>${label}</span>
          <i class="bx bx-check"></i>
        </button>
      `;
    })
    .join("");

  return `
    <div id="themeDropdownMenu" class="theme-dropdown-menu">
      ${optionsHTML}
    </div>
  `;
}

export function initThemeSettings(themeManager) {
  const btnTheme = document.getElementById("btnThemeSettings");
  if (!btnTheme || !themeManager) return;

  const themeWrapper = document.createElement("div");
  themeWrapper.className = "theme-settings-wrapper";
  btnTheme.parentNode.insertBefore(themeWrapper, btnTheme);
  themeWrapper.appendChild(btnTheme);

  themeWrapper.insertAdjacentHTML(
    "beforeend",
    createThemeDropdownHTML(
      themeManager.getThemes(),
      themeManager.getActiveTheme(),
    ),
  );

  const dropdownMenu = themeWrapper.querySelector("#themeDropdownMenu");
  if (!dropdownMenu) return;

  btnTheme.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle("is-open");
  });

  const options = dropdownMenu.querySelectorAll(".theme-option-item");
  options.forEach((opt) => {
    opt.addEventListener("click", (e) => {
      e.stopPropagation();
      const selectedTheme = opt.getAttribute("data-theme-value");
      if (!selectedTheme) return;

      themeManager.applyTheme(selectedTheme);

      options.forEach((item) => {
        item.classList.toggle(
          "is-active",
          item.getAttribute("data-theme-value") === selectedTheme,
        );
      });

      dropdownMenu.classList.remove("is-open");
    });
  });

  document.addEventListener("click", () => {
    dropdownMenu.classList.remove("is-open");
  });
}