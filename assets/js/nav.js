/**
 * Initialise header navigation interactions, popovers, and route state.
 *
 * @param {Object} [options]
 * @param {(query: string) => void} [options.onSearch]
 * @param {(lang: string) => void} [options.onLanguageChange]
 * @returns {{ setActiveRoute: (routePath: string) => void, destroy: () => void }}
 */
export function initNavigation({ onSearch, onLanguageChange } = {}) {
  const header = document.querySelector(".fea-header");
  const nav = document.getElementById("fea-main-nav");
  const burgerBtn = document.getElementById("fea-burger-btn");
  const searchToggle = document.getElementById("fea-search-toggle");
  const searchPanel = document.getElementById("fea-search-panel");
  const searchInput = document.getElementById("fea-search-input");
  const langToggle = document.getElementById("fea-lang-toggle");
  const langMenu = document.getElementById("fea-lang-menu");

  const submenuItems = Array.from(
    document.querySelectorAll(".fea-nav-item.has-submenu"),
  );
  const controller = new AbortController();
  const { signal } = controller;

  function closeSubmenus(except = null) {
    submenuItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove("is-open");
      const trigger = item.querySelector(".fea-nav-trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  function closePopups() {
    if (searchPanel) searchPanel.hidden = true;
    if (searchToggle) searchToggle.setAttribute("aria-expanded", "false");
    if (langMenu) langMenu.hidden = true;
    if (langToggle) langToggle.setAttribute("aria-expanded", "false");
  }

  function closeMobileDrawer() {
    if (nav) nav.classList.remove("is-open");
    if (burgerBtn) {
      burgerBtn.setAttribute("aria-expanded", "false");
      burgerBtn.setAttribute("aria-label", "Abrir menú de navegación");
    }
  }

  burgerBtn?.addEventListener(
    "click",
    (event) => {
      event.stopPropagation();
      if (!nav || !burgerBtn) return;
      const isOpen = nav.classList.toggle("is-open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
      burgerBtn.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación",
      );
      closePopups();
    },
    { signal },
  );

  submenuItems.forEach((item) => {
    const trigger = item.querySelector(".fea-nav-trigger");
    trigger?.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
        const willOpen = !item.classList.contains("is-open");
        closeSubmenus(item);
        closePopups();
        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      },
      { signal },
    );
  });

  searchToggle?.addEventListener(
    "click",
    (event) => {
      event.stopPropagation();
      if (!searchPanel || !searchToggle) return;
      const willOpen = searchPanel.hidden;
      closeSubmenus();
      closePopups();
      searchPanel.hidden = !willOpen;
      searchToggle.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) searchInput?.focus();
    },
    { signal },
  );

  searchPanel?.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      const query = searchInput?.value.trim() ?? "";
      if (!query) return;
      if (typeof onSearch === "function") {
        onSearch(query);
      } else {
        window.location.hash = `#/buscar?q=${encodeURIComponent(query)}`;
      }
      closePopups();
      closeMobileDrawer();
    },
    { signal },
  );

  langToggle?.addEventListener(
    "click",
    (event) => {
      event.stopPropagation();
      if (!langMenu || !langToggle) return;
      const willOpen = langMenu.hidden;
      closeSubmenus();
      closePopups();
      langMenu.hidden = !willOpen;
      langToggle.setAttribute("aria-expanded", String(willOpen));
    },
    { signal },
  );

  langMenu?.querySelectorAll("button[data-lang]").forEach((btn) => {
    btn.addEventListener(
      "click",
      () => {
        const lang = btn.dataset.lang;
        if (!lang) return;
        langMenu.querySelectorAll("button[data-lang]").forEach((item) => {
          item.removeAttribute("aria-current");
        });
        btn.setAttribute("aria-current", "true");
        document.documentElement.lang = lang;
        if (typeof onLanguageChange === "function") onLanguageChange(lang);
        closePopups();
      },
      { signal },
    );
  });

  nav?.querySelectorAll('a[href^="#/"]').forEach((link) => {
    link.addEventListener(
      "click",
      () => {
        closeSubmenus();
        closeMobileDrawer();
      },
      { signal },
    );
  });

  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      if (!header || !header.contains(event.target)) {
        closeSubmenus();
        closePopups();
      }
    },
    { signal },
  );

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape") return;
      closeSubmenus();
      closePopups();
      closeMobileDrawer();
    },
    { signal },
  );

  /**
   * Synchronise aria-current across navigation links for the active route.
   *
   * @param {string} routePath
   */
  function setActiveRoute(routePath) {
    const links = document.querySelectorAll(
      ".fea-nav a[href^='#/'], .nav-list a[href^='#/']",
    );
    links.forEach((link) => {
      const href = link.getAttribute("href") ?? "";
      const target = href.replace(/^#/, "").split("?")[0] || "/";
      const isMatch =
        target === "/" ? routePath === "/" : routePath.startsWith(target);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  return {
    setActiveRoute,
    destroy() {
      controller.abort();
    },
  };
}
