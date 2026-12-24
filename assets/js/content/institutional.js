/**
 * Institutional route copy and bento-rail tile definitions.
 *
 * @typedef {{ type: "h2" | "h3" | "p", text: string } | { type: "ul", callout?: boolean, items: string[] }} InstitutionalBlock
 */

export const INSTITUTIONAL_PAGE = Object.freeze({
  title: "Institucional",
  railLabel: "Panel rápido institucional",
  gridLabel: "Accesos institucionales",
  blocks: Object.freeze([
    { type: "h2", text: "Institucional" },
    { type: "h3", text: "Definición institucional" },
    {
      type: "p",
      text: "La Federación Ecuestre Argentina (FEA) en unión con sus entidades asociadas, es la organización nacional que atiende todos los aspectos del quehacer hípico, teniendo como punto de partida los códigos éticos propios de un deporte noble por excelencia. Actualmente la Federación está integrada por unos 400 clubes hípicos activos de todo el país y 400 clubes que no están activos. También hay un grupo de clubes que no están adheridos a la FEA y practican en un nivel para la actividad inicial. La FEA nuclea a unos 3.000 jinetes y otros tantos caballos federados.",
    },
    {
      type: "p",
      text: "Desde su inicio la Federación organiza y supervisa, en forma regular, una gran cantidad de competencias locales, nacionales y torneos internacionales, de 9 disciplinas diferentes. A nivel internacional, es socio activo de la Federación Ecuestre Internacional (FEI). En su Misión figura el velar por el mantenimiento de las tradiciones ecuestres, promover un mayor y mejor cuidado del caballo, divulgar y desarrollar el deporte hípico objetivo final de su accionar.",
    },
    { type: "h3", text: "Rol institucional en la comunidad Ecuestre" },
    {
      type: "p",
      text: "La FEA asocia alrededor de más de 400 clubes hípicos de todo el país, que organizan actividades hípicas competitivas y participativas en 9 disciplinas deportivas distintas. Asimismo, se cobija a unos 3.000 jinetes federados, y otros tantos equinos. Solo los federados pueden participar en forma regular de las competencias y actividades educativas y de perfeccionamiento que la FEA organiza y/o supervisa en forma permanente, en toda la Nación. Para todos los interesados, se ha puesto a disposición un Departamento de Consulta para los jinetes y sus caballos, que atiende inquietudes y facilita diversos trámites relacionados con la práctica cotidiana de esta actividad.",
    },
    {
      type: "p",
      text: "Entre los trámites que los jinetes federados pueden completar en la FEA figura el pago de la membresía propia y de sus equinos y también todo lo relacionado con la realización de transferencias de caballos. Cabe acotar que la Federación no funciona como registro público de propiedad, sino que solamente registra y certifica al responsable hípico de cada equino. Por otro lado, los Clubes que deseen pertenecer a la Federación deben cumplimentar una serie de requisitos tales como tener su constitución legal, una sede e instalaciones apropiadas a la categoría en la que desea asociarse, pagar una cuota anual, etc.",
    },
    { type: "h2", text: "Consideraciones Institucionales" },
    { type: "h3", text: "Asegurados" },
    {
      type: "p",
      text: "Se encuentran incluidos en esta Póliza, los jinetes y amazonas federados en todas las disciplinas. (Sujeto a las normas de edad de los jinetes incluidas en la Póliza).",
    },
    {
      type: "p",
      text: "Se comunica a todas las entidades afiliadas que por disposición de la Superintendencia del Seguro, todas las pólizas Colectivas de Accidentes Personales, deberán contar con la nómina de las personas que están cubiertas y consignar los siguientes datos:",
    },
    {
      type: "ul",
      callout: true,
      items: [
        "DNI del jinete/amazona escaneado de ambos lados.",
        "Quienes no completen lo pedido no estarán cubiertos con el seguro de equitación.",
      ],
    },
    { type: "h3", text: "Alcances de Cobertura" },
    {
      type: "ul",
      items: [
        "Dentro del edificio y dependencias de la Federación y/o Clubes afiliados a la misma que tengan su cuota anual al día, durante la enseñanza práctica de ejercicios (Salto, Adiestramiento, etc.), y competencias.",
        "Fuera de la Federación y/o Clubes afiliados a ella, durante los actos organizados por los mismos, como ser: prácticas, entrenamientos, exhibiciones, competencias, etc.",
        "En el trayecto de ida y vuelta a la Federación y/o Clubes afiliados a ésta, cualquiera sea el medio habitual de locomoción que se utilice o se realice a pie, salvo motocicletas o vehículos similares.",
      ],
    },
    { type: "h3", text: "Designación de Beneficios" },
    {
      type: "p",
      text: "Si los asegurados dentro de la vigencia del seguro no informaran a la Compañía la designación del o los beneficiarios, los mismos serán automáticamente los herederos legales.",
    },
    { type: "h3", text: "Denuncias de Siniestros" },
    {
      type: "p",
      text: "El asegurado o los beneficiarios comunicarán al asegurador el acaecimiento del siniestro dentro de los tres días de conocerlo, bajo pena de perder el derecho a ser indemnizado, salvo que acredite caso fortuito, fuerza mayor o imposibilidad de hecho sin culpa o negligencia.",
    },
    {
      type: "p",
      text: "Desde el momento de hacerse aparentes las lesiones, el accidentado deberá someterse, a su cargo, a un tratamiento médico racional y seguir las indicaciones del facultativo que le asiste, deberá enviarse al asegurador un certificado del médico que atiende al lesionado expresando la causa y naturaleza de las lesiones sufridas por el asegurado, sus consecuencias conocidas o presuntas y la constancia de que se encuentra sometido a un tratamiento médico racional. El asegurado remitirá al asegurador cada 15 días certificaciones médicas que informen sobre la evolución de las lesiones y actualicen el pronóstico de curación. Asimismo, el asegurado deberá someterse al examen de los médicos del asegurador cada vez que este lo solicite.",
    },
    {
      type: "p",
      text: "El asegurado o los beneficiarios están obligados a suministrar al asegurador, a su pedido la información necesaria para verificar el siniestro o la extensión de la prestación a su cargo, la prueba instrumental en cuanto sea razonable que la suministre, y a permitirle al asegurador las indagaciones necesarias a tales fines sin perjuicio de la información a que se refiere el párrafo anterior.",
    },
    {
      type: "ul",
      callout: true,
      items: [
        "En caso de muerte, la documentación pertinente y la comprobación del derecho de los reclamantes.",
        "En caso de invalidez permanente, la documentación pertinente que incluya el alta y los certificados que acrediten el grado de invalidez definitiva.",
      ],
    },
    { type: "h2", text: "Nota" },
    {
      type: "p",
      text: "La presente Circular es de carácter informativo. El único documento de valor legal y contractual es la póliza correspondiente, la que se encuentra a disposición de los clubes federados, para su integral lectura y conocimiento.",
    },
  ]),
  bentoTiles: Object.freeze([
    Object.freeze({
      slot: "doc",
      title: "Documentos",
      summary: "Estatutos y reglamentos.",
    }),
    Object.freeze({
      slot: "phone",
      title: "Teléfono",
      summary: "Atención federativa.",
    }),
    Object.freeze({
      slot: "email",
      title: "Correo",
      summary: "Secretaría FEA.",
    }),
    Object.freeze({
      slot: "fee",
      title: "Aranceles",
      summary: "Cuotas anuales y pases.",
    }),
    Object.freeze({
      slot: "info",
      title: "Mesa de ayuda",
      summary: "Consultas de clubes y jinetes.",
    }),
    Object.freeze({
      slot: "invoice",
      title: "Facturación",
      summary: "Comprobantes y pagos.",
    }),
    Object.freeze({
      slot: "form",
      title: "Trámites",
      summary: "Altas y transferencias.",
    }),
    Object.freeze({
      slot: "board",
      title: "Consejo Directivo",
      summary: "Autoridades y comisiones.",
    }),
    Object.freeze({
      slot: "circular",
      title: "Circulares",
      summary: "Comunicaciones vigentes.",
    }),
    Object.freeze({
      slot: "legal",
      title: "Póliza y marco legal",
      summary: "Cobertura y normativa.",
    }),
    Object.freeze({
      slot: "newa",
      title: "Novedades",
      summary: "Actualizaciones oficiales.",
    }),
  ]),
});
