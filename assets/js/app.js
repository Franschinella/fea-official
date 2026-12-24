import { SITE_DATA } from "./data.js";
import { initNavigation } from "./nav.js";
import { getRoute, onRouteChange } from "./router.js";
import { createEl, safeUrl } from "./utils.js";

const main = document.getElementById("main-content");

const navigation = initNavigation({
  onSearch(query) {
    // Placeholder until search route rendering is implemented.
    window.location.hash = `#/buscar?q=${encodeURIComponent(query)}`;
  },
  onLanguageChange(lang) {
    // Placeholder until i18n dictionary binding is implemented.
    document.documentElement.setAttribute("data-lang", lang);
  },
});

/**
 * Render the single-post detail view or fallback notice.
 *
 * @param {string} slug
 * @returns {HTMLElement[]}
 */
function renderPostDetail(slug) {
  const post = SITE_DATA.posts.find((p) => p.slug === slug);
  if (!post) {
    return [
      createEl("article", { class: "card" }, [
        createEl("h1", { text: "Artículo no encontrado" }),
        createEl("a", { href: "#/blog", text: "Volver al catálogo" }),
      ]),
    ];
  }
  return [
    createEl("article", { class: "card" }, [
      createEl("a", { href: "#/blog", text: "← Volver al catálogo" }),
      createEl("h1", { text: post.title }),
      createEl("p", { text: post.date }),
      createEl("p", { text: post.body }),
    ]),
  ];
}

/**
 * Build DOM nodes for the requested SPA route.
 *
 * @param {{ path: string, parts: string[] }} route
 * @returns {HTMLElement[]}
 */
function buildRouteNodes(route) {
  if (route.path === "/") {
    return [
      createEl("section", { class: "hero-panel" }, [
        createEl("h1", { text: "Portal Oficial FEA" }),
        createEl("p", {
          text: "Arquitectura mobile-first, accesible y modular.",
        }),
      ]),
    ];
  }

  if (route.path === "/blog") {
    const grid = createEl(
      "div",
      { class: "card-grid" },
      SITE_DATA.posts.map((p) =>
        createEl("article", { class: "card" }, [
          createEl("h2", { text: p.title }),
          createEl("p", { text: p.summary }),
          createEl("a", {
            href: safeUrl(`#/blog/${p.slug}`, { allowHash: true }),
            text: "Leer artículo",
          }),
        ]),
      ),
    );
    return [createEl("h1", { text: "Noticias y artículos" }), grid];
  }

  if (route.parts[0] === "blog" && route.parts[1]) {
    return renderPostDetail(route.parts[1]);
  }

  if (route.path === "/directorios") {
    return [
      createEl("h1", { text: "Deportistas y patrocinadores" }),
      createEl("div", { class: "card-grid" }, [
        ...SITE_DATA.athletes.map((a) =>
          createEl("article", { class: "card" }, [
            createEl("h2", { text: a.name }),
            createEl("p", { text: `${a.discipline} · ${a.club}` }),
          ]),
        ),
        ...SITE_DATA.sponsors.map((s) =>
          createEl("article", { class: "card" }, [
            createEl("h2", { text: s.name }),
            createEl("p", { text: s.tier }),
          ]),
        ),
      ]),
    ];
  }

  return [
    createEl("section", { class: "card" }, [
      createEl("h1", { text: "Calendario" }),
      createEl("p", { text: "Vista en preparación." }),
    ]),
  ];
}

/**
 * Synchronise navigation state and mount route content.
 *
 * @param {{ path: string, parts: string[] }} route
 */
function render(route) {
  navigation.setActiveRoute(route.path);
  if (!main) return;
  main.replaceChildren(...buildRouteNodes(route));
}

onRouteChange((route) => render(route));
if (document.readyState !== "loading") render(getRoute());
