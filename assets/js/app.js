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
 * Build the bento-box dashboard for the home route.
 *
 * @returns {HTMLElement}
 */
function buildHomeBentoGrid() {
  const alertBox = createEl("aside", { class: "bento-card bento-alert" }, [
    createEl("h2", { text: "Avisos" }),
    createEl("p", { text: "Sin alertas activas." }),
  ]);

  const newsBox = createEl("article", { class: "bento-card bento-news" }, [
    createEl("h2", { text: "Actualidad" }),
    createEl("p", { text: "Últimas novedades federativas." }),
  ]);

  const rankingBox = createEl(
    "section",
    { class: "bento-card bento-ranking" },
    [
      createEl("h2", { text: "Ranking" }),
      createEl("p", { text: "Clasificaciones vigentes." }),
    ],
  );

  const infoBox = createEl("section", { class: "bento-card bento-info" }, [
    createEl("h2", { text: "Información" }),
    createEl("p", { text: "Normativa y comunicados." }),
  ]);

  const calendarBox = createEl(
    "section",
    { class: "bento-card bento-calendar" },
    [
      createEl("h2", { text: "Agenda" }),
      createEl("p", { text: "Próximos concursos." }),
    ],
  );

  const qaBox = createEl("section", { class: "bento-card bento-qa" }, [
    createEl("h2", { text: "Consultas" }),
    createEl("p", { text: "Preguntas frecuentes." }),
  ]);

  const formBox = createEl("form", { class: "bento-card bento-form" }, [
    createEl("h2", { text: "Contacto rápido" }),
    createEl("p", { text: "Canal directo con secretaría." }),
  ]);

  const adBox = createEl("aside", { class: "bento-card bento-ad" }, [
    createEl("h2", { text: "Patrocinio" }),
    createEl("p", { text: "Espacio institucional." }),
  ]);

  return createEl(
    "section",
    { class: "bento-grid", "aria-label": "Panel principal F.E.A." },
    [
      alertBox,
      newsBox,
      rankingBox,
      infoBox,
      calendarBox,
      qaBox,
      formBox,
      adBox,
    ],
  );
}

/**
 * Build DOM nodes for the requested SPA route.
 *
 * @param {{ path: string, parts: string[] }} route
 * @returns {HTMLElement[]}
 */
function buildRouteNodes(route) {
  if (route.path === "/") {
    return [buildHomeBentoGrid()];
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
