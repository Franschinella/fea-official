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
 * Build the sticky right-hand bento box for the institutional view.
 *
 * @returns {HTMLElement}
 */
function buildInstitutionalBento() {
  const tiles = [
    ["doc", "Documentos", "Estatutos y reglamentos."],
    ["phone", "Teléfono", "Atención federativa."],
    ["email", "Correo", "Secretaría FEA."],
    ["fee", "Aranceles", "Cuotas anuales y pases."],
    ["info", "Mesa de ayuda", "Consultas de clubes y jinetes."],
    ["invoice", "Facturación", "Comprobantes y pagos."],
    ["form", "Trámites", "Altas y transferencias."],
    ["board", "Consejo Directivo", "Autoridades y comisiones."],
    ["circular", "Circulares", "Comunicaciones vigentes."],
    ["legal", "Póliza y marco legal", "Cobertura y normativa."],
    ["newa", "Novedades", "Actualizaciones oficiales."],
  ];

  const grid = createEl(
    "div",
    { class: "inst-bento-grid", "aria-label": "Accesos institucionales" },
    tiles.map(([slot, title, summary]) =>
      createEl("section", { class: `inst-bento-tile inst-bento-${slot}` }, [
        createEl("h3", { text: title }),
        createEl("p", { text: summary }),
      ]),
    ),
  );

  return createEl(
    "aside",
    { class: "inst-bento-rail", "aria-label": "Panel rápido institucional" },
    [grid],
  );
}

/**
 * Build the Institutional route view with editorial content and sticky bento.
 *
 * @returns {HTMLElement[]}
 */
function buildInstitutionalView() {
  const article = createEl("article", { class: "inst-article" }, [
    createEl("h1", { text: "Institucional" }),
    createEl("h2", { text: "Institucional" }),
    createEl("h3", { text: "Definición institucional" }),
    createEl("p", {
      text: "La Federación Ecuestre Argentina (FEA) en unión con sus entidades asociadas, es la organización nacional que atiende todos los aspectos del quehacer hípico, teniendo como punto de partida los códigos éticos propios de un deporte noble por excelencia. Actualmente la Federación está integrada por unos 400 clubes hípicos activos de todo el país y 400 clubes que no están activos. También hay un grupo de clubes que no están adheridos a la FEA y practican en un nivel para la actividad inicial. La FEA nuclea a unos 3.000 jinetes y otros tantos caballos federados.",
    }),
    createEl("p", {
      text: "Desde su inicio la Federación organiza y supervisa, en forma regular, una gran cantidad de competencias locales, nacionales y torneos internacionales, de 9 disciplinas diferentes. A nivel internacional, es socio activo de la Federación Ecuestre Internacional (FEI). En su Misión figura el velar por el mantenimiento de las tradiciones ecuestres, promover un mayor y mejor cuidado del caballo, divulgar y desarrollar el deporte hípico objetivo final de su accionar.",
    }),
    createEl("h3", { text: "Rol institucional en la comunidad Ecuestre" }),
    createEl("p", {
      text: "La FEA asocia alrededor de más de 400 clubes hípicos de todo el país, que organizan actividades hípicas competitivas y participativas en 9 disciplinas deportivas distintas. Asimismo, se cobija a unos 3.000 jinetes federados, y otros tantos equinos. Solo los federados pueden participar en forma regular de las competencias y actividades educativas y de perfeccionamiento que la FEA organiza y/o supervisa en forma permanente, en toda la Nación. Para todos los interesados, se ha puesto a disposición un Departamento de Consulta para los jinetes y sus caballos, que atiende inquietudes y facilita diversos trámites relacionados con la práctica cotidiana de esta actividad.",
    }),
    createEl("p", {
      text: "Entre los trámites que los jinetes federados pueden completar en la FEA figura el pago de la membresía propia y de sus equinos y también todo lo relacionado con la realización de transferencias de caballos. Cabe acotar que la Federación no funciona como registro público de propiedad, sino que solamente registra y certifica al responsable hípico de cada equino. Por otro lado, los Clubes que deseen pertenecer a la Federación deben cumplimentar una serie de requisitos tales como tener su constitución legal, una sede e instalaciones apropiadas a la categoría en la que desea asociarse, pagar una cuota anual, etc.",
    }),
    createEl("h2", { text: "Consideraciones Institucionales" }),
    createEl("h3", { text: "Asegurados" }),
    createEl("p", {
      text: "Se encuentran incluidos en esta Póliza, los jinetes y amazonas federados en todas las disciplinas. (Sujeto a las normas de edad de los jinetes incluidas en la Póliza).",
    }),
    createEl("p", {
      text: "Se comunica a todas las entidades afiliadas que por disposición de la Superintendencia del Seguro, todas las pólizas Colectivas de Accidentes Personales, deberán contar con la nómina de las personas que están cubiertas y consignar los siguientes datos:",
    }),
    createEl("ul", { class: "inst-callout-list" }, [
      createEl("li", {
        text: "DNI del jinete/amazona escaneado de ambos lados.",
      }),
      createEl("li", {
        text: "Quienes no completen lo pedido no estarán cubiertos con el seguro de equitación.",
      }),
    ]),
    createEl("h3", { text: "Alcances de Cobertura" }),
    createEl("ul", {}, [
      createEl("li", {
        text: "Dentro del edificio y dependencias de la Federación y/o Clubes afiliados a la misma que tengan su cuota anual al día, durante la enseñanza práctica de ejercicios (Salto, Adiestramiento, etc.), y competencias.",
      }),
      createEl("li", {
        text: "Fuera de la Federación y/o Clubes afiliados a ella, durante los actos organizados por los mismos, como ser: prácticas, entrenamientos, exhibiciones, competencias, etc.",
      }),
      createEl("li", {
        text: "En el trayecto de ida y vuelta a la Federación y/o Clubes afiliados a ésta, cualquiera sea el medio habitual de locomoción que se utilice o se realice a pie, salvo motocicletas o vehículos similares.",
      }),
    ]),
    createEl("h3", { text: "Designación de Beneficios" }),
    createEl("p", {
      text: "Si los asegurados dentro de la vigencia del seguro no informaran a la Compañía la designación del o los beneficiarios, los mismos serán automáticamente los herederos legales.",
    }),
    createEl("h3", { text: "Denuncias de Siniestros" }),
    createEl("p", {
      text: "El asegurado o los beneficiarios comunicarán al asegurador el acaecimiento del siniestro dentro de los tres días de conocerlo, bajo pena de perder el derecho a ser indemnizado, salvo que acredite caso fortuito, fuerza mayor o imposibilidad de hecho sin culpa o negligencia.",
    }),
    createEl("p", {
      text: "Desde el momento de hacerse aparentes las lesiones, el accidentado deberá someterse, a su cargo, a un tratamiento médico racional y seguir las indicaciones del facultativo que le asiste, deberá enviarse al asegurador un certificado del médico que atiende al lesionado expresando la causa y naturaleza de las lesiones sufridas por el asegurado, sus consecuencias conocidas o presuntas y la constancia de que se encuentra sometido a un tratamiento médico racional. El asegurado remitirá al asegurador cada 15 días certificaciones médicas que informen sobre la evolución de las lesiones y actualicen el pronóstico de curación. Asimismo, el asegurado deberá someterse al examen de los médicos del asegurador cada vez que este lo solicite.",
    }),
    createEl("p", {
      text: "El asegurado o los beneficiarios están obligados a suministrar al asegurador, a su pedido la información necesaria para verificar el siniestro o la extensión de la prestación a su cargo, la prueba instrumental en cuanto sea razonable que la suministre, y a permitirle al asegurador las indagaciones necesarias a tales fines sin perjuicio de la información a que se refiere el párrafo anterior.",
    }),
    createEl("ul", { class: "inst-callout-list" }, [
      createEl("li", {
        text: "En caso de muerte, la documentación pertinente y la comprobación del derecho de los reclamantes.",
      }),
      createEl("li", {
        text: "En caso de invalidez permanente, la documentación pertinente que incluya el alta y los certificados que acrediten el grado de invalidez definitiva.",
      }),
    ]),
    createEl("h2", { text: "Nota" }),
    createEl("p", {
      text: "La presente Circular es de carácter informativo. El único documento de valor legal y contractual es la póliza correspondiente, la que se encuentra a disposición de los clubes federados, para su integral lectura y conocimiento.",
    }),
  ]);

  return [
    createEl("div", { class: "inst-layout" }, [
      article,
      buildInstitutionalBento(),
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
    return [buildHomeBentoGrid()];
  }

  if (route.path === "/fea/institucional") {
    return buildInstitutionalView();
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
