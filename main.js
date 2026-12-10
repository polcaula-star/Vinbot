const dashboardUrl = 'https://start.vinbot.app/';
const supportedLocales = ['es', 'ca', 'en', 'fr'];
const localeNames = { es: 'Español', ca: 'Català', en: 'English', fr: 'Français' };
const routeLocale = window.location.pathname.split('/').filter(Boolean)[0] || '';
const queryLocale = new URLSearchParams(location.search).get('lang');

let storedLocale = 'es';
try {
  storedLocale = window.localStorage.getItem('vinbot-locale') || 'es';
} catch {}

const requestedLocale = supportedLocales.includes(queryLocale)
  ? queryLocale
  : (supportedLocales.includes(routeLocale) ? routeLocale : storedLocale);
const activeLocale = supportedLocales.includes(requestedLocale) ? requestedLocale : 'es';
let selectedBillingPeriod = 'monthly';
let selectedRecommendedPlan = null;

const featureProfiles = [
  { id: 'drafts', category: 'borradores-ia', catalogId: 'borradores-con-ia', blockId: 'borradores-con-ia', image: '/assets/vinbot/screenshots/01-borradores-ia.png', icon: 'sparkles' },
  { id: 'renewals', category: 'renovacion-visibilidad', catalogId: 'renovaciones', blockId: 'renovaciones', image: '/assets/vinbot/screenshots/02-renovaciones.png', icon: 'refresh-cw' },
  {
    id: 'event-messages',
    category: 'mensajes-automaticos',
    catalogId: 'mensajes-automaticos',
    blockId: 'mensajes-automaticos',
    article: 'mensajes-automaticos-eventos',
    image: '/assets/vinbot/mascota/vinbot-missatges.png',
    icon: 'messages-square',
    videoUrls: {
      ca: 'https://www.youtube.com/embed/0oXR1CP4OYM',
      es: 'https://www.youtube.com/embed/LD0AIUaJuF4',
      en: 'https://www.youtube.com/embed/ylNBS9wyrvY',
      fr: 'https://www.youtube.com/embed/brTk0nd6UXs',
    },
  },
  { id: 'likes', category: 'respuestas-likes', catalogId: 'respuestas-a-likes', blockId: 'respuestas-a-likes', image: '/assets/vinbot/screenshots/03-respuestas-likes.png', icon: 'heart' },
  { id: 'negotiator', category: 'negociacion-reglas', catalogId: 'negociador-vinbot', blockId: 'negociador-vinbot', image: '/assets/vinbot/screenshots/04-negociador.png', icon: 'handshake' },
  { id: 'strategy', category: 'estrategia-negociacion', catalogId: 'estrategia-de-negociacion', blockId: 'estrategia-de-negociacion', image: '/assets/vinbot/screenshots/05-estrategia-negociacion.png', icon: 'sliders-horizontal' },
  { id: 'inventory', category: 'inventario-actividad', catalogId: 'inventario-y-actividad', blockId: 'inventario-y-actividad', image: '/assets/vinbot/screenshots/06-inventario-demo.png', icon: 'package-search' },
];

const copy = {
  es: {
    title: 'Vinbot | Automatiza tus ventas en Vinted',
    description: 'Automatiza tus ventas en Vinted con Vinbot. Gestiona tus anuncios, utiliza herramientas de inteligencia artificial y ahorra tiempo.',
    skip: 'Saltar al contenido',
    navHow: 'Cómo funciona',
    navFeatures: "Funciones y guías",
    navPlans: 'Planes',
    navGuides: 'Guías',
    navFaq: 'Preguntas',
    login: 'Iniciar sesión',
    configure: "Encontrar mi plan",
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    language: 'Cambiar idioma',
    heroEyebrow: 'TU ASISTENTE PARA VINTED',
    heroTitle: "Tu negocio de Vinted, al siguiente nivel.",
    heroDescription: "Automatiza negociaciones, crea anuncios con IA, organiza tus envíos y controla tu actividad desde una única plataforma.",
    heroPrimary: "Probar 7 días gratis",
    heroSecondary: 'Descubre cómo funciona',
    mobileCta: "Probar 7 días gratis",
    heroNote: "Sin tarjeta · 0 € hoy · Te avisamos antes de que termine la prueba",
    statusActive: 'Vinbot listo para ayudarte',
    plannerEyebrow: "ENCUENTRA TU PLAN",
    plannerTitle: 'Cuéntanos cómo vendes.',
    plannerDescription: 'Responde cuatro preguntas y te recomendaremos uno de los planes de Vinbot que cubre tus necesidades.',
    plannerTrust: 'La suscripción y los cambios de plan se gestionan en tu cuenta de Vinbot.',
    plannerStarting: '¿Estás empezando a vender en Vinted?',
    startingYes: 'Sí, estoy empezando',
    startingNo: 'No, ya vendo',
    plannerVolume: '¿Cuántos artículos tienes publicados?',
    volumeStarter: 'Hasta 150',
    volumeGrowth: 'De 151 a 500',
    volumeScale: 'Más de 500',
    plannerAccounts: '¿Gestionas una sola cuenta o varias cuentas?',
    accountsNo: 'Una cuenta',
    accountsYes: 'Varias cuentas',
    plannerAutomation: '¿Qué nivel de automatización necesitas?',
    automationBasic: 'Herramientas básicas',
    automationSales: 'Automatizar mis ventas',
    automationExclusive: "Ofertas a favoritos, IA y analíticas",
    plannerAction: 'Ver mi recomendación',
    resultEmptyLabel: 'TU CONFIGURACIÓN',
    resultEmptyTitle: 'Encuentra el plan que cubre tus necesidades.',
    resultEmptyText: 'Responde las preguntas para ver una recomendación personalizada.',
    basicVolumeNote: 'Has indicado {volume} anuncios. Básico cubre hasta 150; Pro admite anuncios ilimitados.',
    basicAutomationNote: "IA, ofertas automáticas y analíticas para gestionar tus ventas.",
    newFeatures: "Automatización, IA, catálogo y control de tu negocio en una sola plataforma.",
    pricingEyebrow: 'PLANES VINBOT',
    pricingTitle: 'El plan adecuado para cada forma de vender.',
    pricingDescription: "Automatización, IA, catálogo y control de tu negocio en una sola plataforma.",
    pricingNote: "Los botones abren Vinbot para consultar o gestionar tu suscripción; esta web no activa cargos ni modifica planes.",
    choosePlan: "Probar 7 días gratis",
    morePopular: "Más popular",
    recommendedForYou: 'Recomendado para ti',
    monthlyLabel: 'Mensual',
    annualLabel: 'Anual (20 % de descuento)',
    billingPeriodLabel: 'Periodo de facturación',
    annual: '/año',
    pricePerAccount: "1 cuenta de Vinted incluida.",
    enterpriseAccountNote: "3 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes.",
    comingSoon: 'Próximamente',
    comparisonTitle: 'Compara todas las funcionalidades',
    comparisonRegionLabel: 'Tabla comparativa de planes',
    comparisonFeature: 'Funcionalidad',
    included: 'Incluida',
    notIncluded: 'No incluida',
    vatIncluded: 'IVA incluido',
    comparisonAccountLabel: "3 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes.",
    comparisonGroups: [
      {
        "title": "Gestión del negocio",
        "rows": [
          {
            "label": "Anuncios activos",
            "values": [
              "150",
              "Ilimitados",
              "Ilimitados"
            ]
          },
          {
            "label": "Anuncios con IA al mes",
            "values": [
              "30",
              "Ilimitados",
              "Ilimitados"
            ]
          },
          {
            "label": "Respuestas del asistente al día",
            "values": [
              "3",
              "10",
              "30"
            ]
          },
          {
            "label": "Cuentas incluidas",
            "values": [
              "1",
              "1",
              "3"
            ]
          },
          {
            "label": "Cuenta adicional",
            "values": [
              false,
              false,
              "19,99 €"
            ]
          },
          {
            "label": "Soporte",
            "values": [
              "Correo",
              "Correo prioritario",
              "Prioritario con llamada"
            ]
          }
        ]
      },
      {
        "title": "Ventas y automatización",
        "rows": [
          {
            "label": "Bot negociador",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "IA que responde a compradores",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Ofertas a favoritos",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Seguimiento de chats fríos",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Anuncios e inventario",
        "rows": [
          {
            "label": "Republicación automática",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Republicación en horas punta",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Publicación de borradores",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Lotes y rentabilidad",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Fotos en la nube",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Chats, pedidos y envíos",
        "rows": [
          {
            "label": "Bandeja de chats y ofertas",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Calendario de envíos",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Avisos personalizados",
            "values": [
              true,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Gestión del negocio",
        "rows": [
          {
            "label": "Analíticas y objetivos",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Contabilidad",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Seguidores",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Gestión multicuenta",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Mover anuncios entre cuentas",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Satisfacción de compradores (beta)",
            "values": [
              false,
              false,
              true
            ]
          }
        ]
      }
    ],
    pendingFeaturesNote: "Satisfacción de compradores (beta) — Consulta el NPS estimado.",
    monthly: '/mes',
    basedOn: 'Recomendación según tus respuestas',
    resultPlanLabel: 'PLAN RECOMENDADO',
    closeScreenshot: 'Cerrar',
    howEyebrow: 'CÓMO FUNCIONA',
    howTitle: 'Configuras una vez. Vinbot mantiene el ritmo.',
    howDescription: 'No sustituye tu criterio: ejecuta el trabajo repetitivo siguiendo las reglas que tú defines.',
    stepOneTitle: 'Marca tus reglas',
    stepOneText: 'Decide qué activar, cuándo actuar y qué límites debe respetar Vinbot.',
    stepTwoTitle: 'Activa tu asistente',
    stepTwoText: 'Deja preparada tu operativa en un solo lugar y revisa cada función.',
    stepThreeTitle: 'Dedica tiempo a vender',
    stepThreeText: 'Vinbot se ocupa de las tareas repetitivas mientras tú preparas pedidos y compras.',
    guidesEyebrow: 'GUÍAS VINBOT',
    guidesTitle: 'Configura Vinbot paso a paso.',
    guidesDescription: 'Explicaciones paso a paso y videotutoriales disponibles para algunas funciones.',
    videoUpcoming: 'Vídeo próximamente',
    guideExpand: 'Ver explicación',
    guideWritten: 'Abrir guía escrita',
    guideSteps: 'Pasos para configurarla',
    guideTip: 'Consejo',
    guideVideo: 'Videotutorial',
    zoomScreenshot: 'Ampliar captura',
    faqEyebrow: 'PREGUNTAS FRECUENTES',
    faqTitle: 'Todo claro antes de empezar.',
    faqDescription: "Resuelve tus dudas sobre los planes, la automatización y la gestión de tu suscripción.",
    finalEyebrow: 'VINBOT ESTÁ PREPARADO CUANDO TÚ LO ESTÉS',
    finalTitle: 'Deja que Vinbot se encargue del trabajo repetitivo.',
    finalDescription: 'Accede a la aplicación, configura tus reglas y descubre qué partes de tu operativa puedes simplificar desde hoy.',
    finalAction: "Probar 7 días gratis",
    finalSecondary: "Encontrar mi plan",
    finalNote: 'La suscripción, los pagos y los cambios de plan se gestionan directamente desde tu cuenta de Vinbot.',
    footerTagline: 'Tu asistente de automatización para Vinted.',
    footerNotice: 'Vinbot es una herramienta independiente y no está afiliada a Vinted.',
    footerProduct: 'Producto',
    footerAccess: 'Acceso',
    footerLegal: 'Legal',
    footerPrivacy: 'Privacidad',
    footerTerms: 'Términos',
    footerContact: 'Contacto',
    plans: [
      {
        "id": "basic",
        "name": "Básico",
        "price": "29,99",
        "annualPrice": "287,90",
        "description": "Lo esencial para automatizar tu tienda.",
        "features": [
          {
            "label": "Anuncios activos: 150"
          },
          {
            "label": "Anuncios con IA al mes: 30"
          },
          {
            "label": "Bot negociador"
          },
          {
            "label": "Republicación automática"
          },
          {
            "label": "Bandeja de chats y ofertas"
          },
          {
            "label": "Calendario de envíos"
          },
          {
            "label": "Avisos personalizados"
          },
          {
            "label": "Respuestas del asistente al día: 3"
          },
          {
            "label": "Soporte: Correo"
          }
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "price": "49,99",
        "annualPrice": "479,90",
        "description": "IA, ofertas automáticas y analíticas para gestionar tus ventas.",
        "features": [
          {
            "label": "Anuncios activos: Ilimitados"
          },
          {
            "label": "Anuncios con IA al mes: Ilimitados"
          },
          {
            "label": "Bot negociador"
          },
          {
            "label": "IA que responde a compradores"
          },
          {
            "label": "Ofertas a favoritos"
          },
          {
            "label": "Seguimiento de chats fríos"
          },
          {
            "label": "Republicación automática"
          },
          {
            "label": "Republicación en horas punta"
          },
          {
            "label": "Publicación de borradores"
          },
          {
            "label": "Lotes y rentabilidad"
          },
          {
            "label": "Fotos en la nube"
          },
          {
            "label": "Bandeja de chats y ofertas"
          },
          {
            "label": "Calendario de envíos"
          },
          {
            "label": "Avisos personalizados"
          },
          {
            "label": "Analíticas y objetivos"
          },
          {
            "label": "Contabilidad"
          },
          {
            "label": "Seguidores"
          },
          {
            "label": "Respuestas del asistente al día: 10"
          },
          {
            "label": "Soporte: Correo prioritario"
          }
        ]
      },
      {
        "id": "enterprise",
        "name": "Enterprise",
        "price": "69,99",
        "annualPrice": "671,90",
        "description": "Todo lo de Pro y gestión centralizada de varias cuentas.",
        "features": [
          {
            "label": "Todo lo de Pro"
          },
          {
            "label": "Cuentas incluidas: 3"
          },
          {
            "label": "3 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."
          },
          {
            "label": "Gestión multicuenta"
          },
          {
            "label": "Mover anuncios entre cuentas"
          },
          {
            "label": "Satisfacción de compradores (beta)"
          },
          {
            "label": "Respuestas del asistente al día: 30"
          },
          {
            "label": "Soporte: Prioritario con llamada"
          }
        ]
      }
    ],
    recommendation: {"basic":{"why":"Lo esencial para automatizar tu tienda."},"pro":{"why":"IA, ofertas automáticas y analíticas para gestionar tus ventas."},"enterprise":{"why":"3 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."}},
    faqs: [
      [
        "¿Qué es Vinbot?",
        "Automatización, IA, catálogo y control de tu negocio en una sola plataforma."
      ],
      [
        "¿Qué incluye la prueba gratuita?",
        "Sin tarjeta · 0 € hoy · Te avisamos antes de que termine la prueba"
      ],
      [
        "¿Qué diferencias hay entre los planes?",
        "Básico: 150 anuncios, 30 con IA/mes. Pro: anuncios ilimitados, IA para compradores y analíticas. 3 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."
      ],
      [
        "¿Qué plan permite gestionar varias cuentas?",
        "3 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."
      ],
      [
        "¿Está incluida la republicación automática?",
        "Todos los planes: Republicación automática. Pro y Enterprise: Republicación en horas punta."
      ],
      [
        "¿Vinbot está afiliado a Vinted?",
        "No. Vinbot es una herramienta independiente; respeta las condiciones de Vinted."
      ],
      [
        "¿Cómo cancelo mi suscripción?",
        "Gestiona tu suscripción desde tu cuenta de Vinbot y consulta las condiciones aplicables."
      ]
    ],
  },
  ca: {
    title: 'Vinbot | Automatitza les teves vendes a Vinted',
    description: 'Automatitza les vendes a Vinted amb Vinbot. Gestiona els anuncis, utilitza eines d’intel·ligència artificial i estalvia temps.',
    skip: 'Salta al contingut',
    navHow: 'Com funciona',
    navFeatures: "Funcions i guies",
    navPlans: 'Plans',
    navGuides: 'Guies',
    navFaq: 'Preguntes',
    login: 'Inicia sessió',
    configure: "Trobar el meu pla",
    menuOpen: 'Obre el menú',
    menuClose: 'Tanca el menú',
    language: 'Canvia l’idioma',
    heroEyebrow: 'EL TEU ASSISTENT PER A VINTED',
    heroTitle: "El teu negoci de Vinted, al següent nivell.",
    heroDescription: "Automatitza negociacions, crea anuncis amb IA, organitza els enviaments i controla l’activitat des d’una sola plataforma.",
    heroPrimary: "Prova 7 dies gratis",
    heroSecondary: 'Descobreix com funciona',
    mobileCta: "Prova 7 dies gratis",
    heroNote: "Sense targeta · 0 € avui · T’avisem abans que acabi la prova",
    statusActive: 'Vinbot està preparat per ajudar-te',
    plannerEyebrow: "TROBA EL TEU PLA",
    plannerTitle: 'Explica’ns com vens.',
    plannerDescription: 'Respon quatre preguntes i et recomanarem un dels plans de Vinbot que cobreix les teves necessitats.',
    plannerTrust: 'La subscripció i els canvis de pla es gestionen des del teu compte de Vinbot.',
    plannerStarting: 'Estàs començant a vendre a Vinted?',
    startingYes: 'Sí, estic començant',
    startingNo: 'No, ja venc',
    plannerVolume: 'Quants articles tens publicats?',
    volumeStarter: 'Fins a 150',
    volumeGrowth: 'De 151 a 500',
    volumeScale: 'Més de 500',
    plannerAccounts: 'Gestiones un sol compte o diversos comptes?',
    accountsNo: 'Un compte',
    accountsYes: 'Diversos comptes',
    plannerAutomation: 'Quin nivell d’automatització necessites?',
    automationBasic: 'Eines bàsiques',
    automationSales: 'Automatitzar les vendes',
    automationExclusive: "Ofertes a favorits, IA i analítiques",
    plannerAction: 'Veure la meva recomanació',
    resultEmptyLabel: 'LA TEVA CONFIGURACIÓ',
    resultEmptyTitle: 'Troba el pla que cobreix les teves necessitats.',
    resultEmptyText: 'Respon les preguntes per veure una recomanació personalitzada.',
    basicVolumeNote: 'Has indicat {volume} anuncis. Básico en cobreix fins a 150; Pro admet anuncis il·limitats.',
    basicAutomationNote: "IA, ofertes automàtiques i analítiques per gestionar les vendes.",
    newFeatures: "Automatització, IA, catàleg i control del negoci en una sola plataforma.",
    pricingEyebrow: 'PLANS VINBOT',
    pricingTitle: 'El pla adequat per a cada manera de vendre.',
    pricingDescription: "Automatització, IA, catàleg i control del negoci en una sola plataforma.",
    pricingNote: "Els botons obren Vinbot per consultar o gestionar la subscripció; aquest web no activa càrrecs ni modifica plans.",
    choosePlan: "Prova 7 dies gratis",
    morePopular: "Més popular",
    recommendedForYou: 'Recomanat per a tu',
    monthlyLabel: 'Mensual',
    annualLabel: 'Anual (20 % de descompte)',
    billingPeriodLabel: 'Període de facturació',
    annual: '/any',
    pricePerAccount: "1 compte de Vinted inclòs.",
    enterpriseAccountNote: "3 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes.",
    comingSoon: 'Pròximament',
    comparisonTitle: 'Compara totes les funcionalitats',
    comparisonRegionLabel: 'Taula comparativa de plans',
    comparisonFeature: 'Funcionalitat',
    included: 'Inclosa',
    notIncluded: 'No inclosa',
    vatIncluded: 'IVA inclòs',
    comparisonAccountLabel: "3 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes.",
    comparisonGroups: [
      {
        "title": "Gestió del negoci",
        "rows": [
          {
            "label": "Anuncis actius",
            "values": [
              "150",
              "Il·limitats",
              "Il·limitats"
            ]
          },
          {
            "label": "Anuncis amb IA al mes",
            "values": [
              "30",
              "Il·limitats",
              "Il·limitats"
            ]
          },
          {
            "label": "Respostes de l’assistent al dia",
            "values": [
              "3",
              "10",
              "30"
            ]
          },
          {
            "label": "Comptes inclosos",
            "values": [
              "1",
              "1",
              "3"
            ]
          },
          {
            "label": "Compte addicional",
            "values": [
              false,
              false,
              "19,99 €"
            ]
          },
          {
            "label": "Suport",
            "values": [
              "Correu",
              "Correu prioritari",
              "Prioritari amb trucada"
            ]
          }
        ]
      },
      {
        "title": "Vendes i automatització",
        "rows": [
          {
            "label": "Bot negociador",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "IA que respon compradors",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Ofertes a favorits",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Seguiment de xats freds",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Anuncis i inventari",
        "rows": [
          {
            "label": "Republicació automàtica",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Republicació en hores punta",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Publicació d’esborranys",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Lots i rendibilitat",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Fotos al núvol",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Xats, comandes i enviaments",
        "rows": [
          {
            "label": "Safata de xats i ofertes",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Calendari d’enviaments",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Avisos personalitzats",
            "values": [
              true,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Gestió del negoci",
        "rows": [
          {
            "label": "Analítiques i objectius",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Comptabilitat",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Seguidors",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Gestió multicomptes",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Mou anuncis entre comptes",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Satisfacció de compradors (beta)",
            "values": [
              false,
              false,
              true
            ]
          }
        ]
      }
    ],
    pendingFeaturesNote: "Satisfacció de compradors (beta) — Consulta l’NPS estimat.",
    monthly: '/mes',
    basedOn: 'Recomanació segons les teves respostes',
    resultPlanLabel: 'PLA RECOMANAT',
    closeScreenshot: 'Tancar',
    howEyebrow: 'COM FUNCIONA',
    howTitle: 'Configures una vegada. Vinbot manté el ritme.',
    howDescription: 'No substitueix el teu criteri: executa la feina repetitiva seguint les regles que tu defineixes.',
    stepOneTitle: 'Marca les teves regles',
    stepOneText: 'Decideix què activar, quan actuar i quins límits ha de respectar Vinbot.',
    stepTwoTitle: 'Activa el teu assistent',
    stepTwoText: 'Deixa preparada la teva operativa en un sol lloc i revisa cada funció.',
    stepThreeTitle: 'Dedica temps a vendre',
    stepThreeText: 'Vinbot s’ocupa de les tasques repetitives mentre tu prepares comandes i compres.',
    guidesEyebrow: 'GUIES VINBOT',
    guidesTitle: 'Configura Vinbot pas a pas.',
    guidesDescription: 'Explicacions pas a pas i videotutorials disponibles per a algunes funcions.',
    videoUpcoming: 'Vídeo pròximament',
    guideExpand: 'Veure explicació',
    guideWritten: 'Obrir guia escrita',
    guideSteps: 'Passos per configurar-la',
    guideTip: 'Consell',
    guideVideo: 'Videotutorial',
    zoomScreenshot: 'Ampliar captura',
    faqEyebrow: 'PREGUNTES FREQÜENTS',
    faqTitle: 'Tot clar abans de començar.',
    faqDescription: "Resol els dubtes sobre els plans, l’automatització i la gestió de la subscripció.",
    finalEyebrow: 'VINBOT ESTÀ PREPARAT QUAN TU HO ESTIGUIS',
    finalTitle: 'Deixa que Vinbot s’encarregui de la feina repetitiva.',
    finalDescription: 'Accedeix a l’aplicació, configura les teves regles i descobreix quines parts de la teva operativa pots simplificar avui mateix.',
    finalAction: "Prova 7 dies gratis",
    finalSecondary: "Trobar el meu pla",
    finalNote: 'La subscripció, els pagaments i els canvis de pla es gestionen directament des del teu compte de Vinbot.',
    footerTagline: 'El teu assistent d’automatització per a Vinted.',
    footerNotice: 'Vinbot és una eina independent i no està afiliada a Vinted.',
    footerProduct: 'Producte',
    footerAccess: 'Accés',
    footerLegal: 'Legal',
    footerPrivacy: 'Privacitat',
    footerTerms: 'Termes',
    footerContact: 'Contacte',
    plans: [
      {
        "id": "basic",
        "name": "Bàsic",
        "price": "29,99",
        "annualPrice": "287,90",
        "description": "L’essencial per automatitzar la teva botiga.",
        "features": [
          {
            "label": "Anuncis actius: 150"
          },
          {
            "label": "Anuncis amb IA al mes: 30"
          },
          {
            "label": "Bot negociador"
          },
          {
            "label": "Republicació automàtica"
          },
          {
            "label": "Safata de xats i ofertes"
          },
          {
            "label": "Calendari d’enviaments"
          },
          {
            "label": "Avisos personalitzats"
          },
          {
            "label": "Respostes de l’assistent al dia: 3"
          },
          {
            "label": "Suport: Correu"
          }
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "price": "49,99",
        "annualPrice": "479,90",
        "description": "IA, ofertes automàtiques i analítiques per gestionar les vendes.",
        "features": [
          {
            "label": "Anuncis actius: Il·limitats"
          },
          {
            "label": "Anuncis amb IA al mes: Il·limitats"
          },
          {
            "label": "Bot negociador"
          },
          {
            "label": "IA que respon compradors"
          },
          {
            "label": "Ofertes a favorits"
          },
          {
            "label": "Seguiment de xats freds"
          },
          {
            "label": "Republicació automàtica"
          },
          {
            "label": "Republicació en hores punta"
          },
          {
            "label": "Publicació d’esborranys"
          },
          {
            "label": "Lots i rendibilitat"
          },
          {
            "label": "Fotos al núvol"
          },
          {
            "label": "Safata de xats i ofertes"
          },
          {
            "label": "Calendari d’enviaments"
          },
          {
            "label": "Avisos personalitzats"
          },
          {
            "label": "Analítiques i objectius"
          },
          {
            "label": "Comptabilitat"
          },
          {
            "label": "Seguidors"
          },
          {
            "label": "Respostes de l’assistent al dia: 10"
          },
          {
            "label": "Suport: Correu prioritari"
          }
        ]
      },
      {
        "id": "enterprise",
        "name": "Enterprise",
        "price": "69,99",
        "annualPrice": "671,90",
        "description": "Tot el de Pro i gestió centralitzada de diversos comptes.",
        "features": [
          {
            "label": "Tot el de Pro"
          },
          {
            "label": "Comptes inclosos: 3"
          },
          {
            "label": "3 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."
          },
          {
            "label": "Gestió multicomptes"
          },
          {
            "label": "Mou anuncis entre comptes"
          },
          {
            "label": "Satisfacció de compradors (beta)"
          },
          {
            "label": "Respostes de l’assistent al dia: 30"
          },
          {
            "label": "Suport: Prioritari amb trucada"
          }
        ]
      }
    ],
    recommendation: {"basic":{"why":"L’essencial per automatitzar la teva botiga."},"pro":{"why":"IA, ofertes automàtiques i analítiques per gestionar les vendes."},"enterprise":{"why":"3 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."}},
    faqs: [
      [
        "Què és Vinbot?",
        "Automatització, IA, catàleg i control del negoci en una sola plataforma."
      ],
      [
        "Què inclou la prova gratuïta?",
        "Sense targeta · 0 € avui · T’avisem abans que acabi la prova"
      ],
      [
        "Quines diferències hi ha entre els plans?",
        "Bàsic: 150 anuncis, 30 amb IA/mes. Pro: anuncis il·limitats, IA per a compradors i analítiques. 3 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."
      ],
      [
        "Quin pla permet diversos comptes?",
        "3 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."
      ],
      [
        "La republicació automàtica està inclosa?",
        "Tots els plans: Republicació automàtica. Pro i Enterprise: Republicació en hores punta."
      ],
      [
        "Vinbot està afiliat a Vinted?",
        "No. Vinbot és una eina independent; respecta les condicions de Vinted."
      ],
      [
        "Com cancel·lo la subscripció?",
        "Gestiona-la des del teu compte de Vinbot i consulta les condicions aplicables."
      ]
    ],
  },
  en: {
    title: 'Vinbot | Automate your Vinted sales',
    description: 'Automate your Vinted sales with Vinbot. Manage listings, use AI tools and save time.',
    skip: 'Skip to content',
    navHow: 'How it works',
    navFeatures: "Features and guides",
    navPlans: 'Plans',
    navGuides: 'Guides',
    navFaq: 'Questions',
    login: 'Log in',
    configure: "Find my plan",
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    language: 'Change language',
    heroEyebrow: 'YOUR ASSISTANT FOR VINTED',
    heroTitle: "Take your Vinted business to the next level.",
    heroDescription: "Automate negotiations, create AI listings, organise shipping and manage your activity in one workspace.",
    heroPrimary: "Start your 7-day free trial",
    heroSecondary: 'Discover how it works',
    mobileCta: "Start your 7-day free trial",
    heroNote: "No card · €0 today · We remind you before the trial ends",
    statusActive: 'Vinbot is ready to help',
    plannerEyebrow: "FIND YOUR PLAN",
    plannerTitle: 'Tell us how you sell.',
    plannerDescription: 'Answer four questions and we will recommend a Vinbot plan that covers your needs.',
    plannerTrust: 'Subscriptions and plan changes are managed in your Vinbot account.',
    plannerStarting: 'Are you just starting to sell on Vinted?',
    startingYes: 'Yes, I am just starting',
    startingNo: 'No, I already sell',
    plannerVolume: 'How many items do you have listed?',
    volumeStarter: 'Up to 150',
    volumeGrowth: '151 to 500',
    volumeScale: 'More than 500',
    plannerAccounts: 'Do you manage one account or multiple accounts?',
    accountsNo: 'One account',
    accountsYes: 'Multiple accounts',
    plannerAutomation: 'What level of automation do you need?',
    automationBasic: 'Basic tools',
    automationSales: 'Automate my sales',
    automationExclusive: "Offers to favourites, AI and analytics",
    plannerAction: 'See my recommendation',
    resultEmptyLabel: 'YOUR SETUP',
    resultEmptyTitle: 'Find the plan that covers your needs.',
    resultEmptyText: 'Answer the questions to see a tailored recommendation.',
    basicVolumeNote: 'You indicated {volume} listings. Básico covers up to 150; Pro supports unlimited listings.',
    basicAutomationNote: "AI, automatic offers and analytics to manage your sales.",
    newFeatures: "Automation, AI, catalogue and business management in one workspace.",
    pricingEyebrow: 'VINBOT PLANS',
    pricingTitle: 'The right plan for the way you sell.',
    pricingDescription: "Automation, AI, catalogue and business management in one workspace.",
    pricingNote: "The buttons open Vinbot to review or manage your subscription; this website does not charge or change plans.",
    choosePlan: "Start your 7-day free trial",
    morePopular: "Most popular",
    recommendedForYou: 'Recommended for you',
    monthlyLabel: 'Monthly',
    annualLabel: 'Annual (20% off)',
    billingPeriodLabel: 'Billing period',
    annual: '/year',
    pricePerAccount: "1 Vinted account included.",
    enterpriseAccountNote: "3 Vinted accounts included. Each extra account: €19.99/month.",
    comingSoon: 'Coming soon',
    comparisonTitle: 'Compare all features',
    comparisonRegionLabel: 'Plan comparison table',
    comparisonFeature: 'Feature',
    included: 'Included',
    notIncluded: 'Not included',
    vatIncluded: 'VAT included',
    comparisonAccountLabel: "3 Vinted accounts included. Each extra account: €19.99/month.",
    comparisonGroups: [
      {
        "title": "Business management",
        "rows": [
          {
            "label": "Active listings",
            "values": [
              "150",
              "Unlimited",
              "Unlimited"
            ]
          },
          {
            "label": "AI listings per month",
            "values": [
              "30",
              "Unlimited",
              "Unlimited"
            ]
          },
          {
            "label": "Assistant replies per day",
            "values": [
              "3",
              "10",
              "30"
            ]
          },
          {
            "label": "Included accounts",
            "values": [
              "1",
              "1",
              "3"
            ]
          },
          {
            "label": "Extra account",
            "values": [
              false,
              false,
              "€19.99/mo"
            ]
          },
          {
            "label": "Support",
            "values": [
              "Email",
              "Priority email",
              "Priority with call"
            ]
          }
        ]
      },
      {
        "title": "Sales and automation",
        "rows": [
          {
            "label": "Negotiation bot",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "AI buyer replies",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Offers to favourites",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Cold chat follow-up",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Listings and inventory",
        "rows": [
          {
            "label": "Automatic relisting",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Peak-hour relisting",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Publish drafts",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Purchase lots and profitability",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Cloud photo library",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Chats, orders and shipping",
        "rows": [
          {
            "label": "Chats and offers inbox",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Shipping calendar",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Custom alerts",
            "values": [
              true,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Business management",
        "rows": [
          {
            "label": "Analytics and goals",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Accounting",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Followers",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Multi-account management",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Move listings between accounts",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Buyer satisfaction (beta)",
            "values": [
              false,
              false,
              true
            ]
          }
        ]
      }
    ],
    pendingFeaturesNote: "Buyer satisfaction (beta) — View estimated NPS.",
    monthly: '/month',
    basedOn: 'Recommended based on your answers',
    resultPlanLabel: 'RECOMMENDED PLAN',
    closeScreenshot: 'Close',
    howEyebrow: 'HOW IT WORKS',
    howTitle: 'Set it up once. Vinbot keeps the pace.',
    howDescription: 'It does not replace your judgement: it handles repetitive work according to the rules you set.',
    stepOneTitle: 'Set your rules',
    stepOneText: 'Choose what to activate, when to act and which limits Vinbot must respect.',
    stepTwoTitle: 'Activate your assistant',
    stepTwoText: 'Prepare your workflow in one place and review every feature.',
    stepThreeTitle: 'Spend time selling',
    stepThreeText: 'Vinbot handles repetitive tasks while you prepare orders and source inventory.',
    guidesEyebrow: 'VINBOT GUIDES',
    guidesTitle: 'Set up Vinbot step by step.',
    guidesDescription: 'Step-by-step explanations and video tutorials are available for selected features.',
    videoUpcoming: 'Video coming soon',
    guideExpand: 'See explanation',
    guideWritten: 'Open written guide',
    guideSteps: 'Setup steps',
    guideTip: 'Tip',
    guideVideo: 'Video tutorial',
    zoomScreenshot: 'Enlarge screenshot',
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle: 'Everything clear before you start.',
    faqDescription: "Answers about plans, automation and managing your subscription.",
    finalEyebrow: 'VINBOT IS READY WHEN YOU ARE',
    finalTitle: 'Let Vinbot handle the repetitive work.',
    finalDescription: 'Access the app, set your rules and discover which parts of your workflow you can simplify today.',
    finalAction: "Start your 7-day free trial",
    finalSecondary: "Find my plan",
    finalNote: 'Subscriptions, payments and plan changes are managed directly in your Vinbot account.',
    footerTagline: 'Your automation assistant for Vinted.',
    footerNotice: 'Vinbot is an independent tool and is not affiliated with Vinted.',
    footerProduct: 'Product',
    footerAccess: 'Access',
    footerLegal: 'Legal',
    footerPrivacy: 'Privacy',
    footerTerms: 'Terms',
    footerContact: 'Contact',
    plans: [
      {
        "id": "basic",
        "name": "Basic",
        "price": "29,99",
        "annualPrice": "287,90",
        "description": "The essentials to automate your shop.",
        "features": [
          {
            "label": "Active listings: 150"
          },
          {
            "label": "AI listings per month: 30"
          },
          {
            "label": "Negotiation bot"
          },
          {
            "label": "Automatic relisting"
          },
          {
            "label": "Chats and offers inbox"
          },
          {
            "label": "Shipping calendar"
          },
          {
            "label": "Custom alerts"
          },
          {
            "label": "Assistant replies per day: 3"
          },
          {
            "label": "Support: Email"
          }
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "price": "49,99",
        "annualPrice": "479,90",
        "description": "AI, automatic offers and analytics to manage your sales.",
        "features": [
          {
            "label": "Active listings: Unlimited"
          },
          {
            "label": "AI listings per month: Unlimited"
          },
          {
            "label": "Negotiation bot"
          },
          {
            "label": "AI buyer replies"
          },
          {
            "label": "Offers to favourites"
          },
          {
            "label": "Cold chat follow-up"
          },
          {
            "label": "Automatic relisting"
          },
          {
            "label": "Peak-hour relisting"
          },
          {
            "label": "Publish drafts"
          },
          {
            "label": "Purchase lots and profitability"
          },
          {
            "label": "Cloud photo library"
          },
          {
            "label": "Chats and offers inbox"
          },
          {
            "label": "Shipping calendar"
          },
          {
            "label": "Custom alerts"
          },
          {
            "label": "Analytics and goals"
          },
          {
            "label": "Accounting"
          },
          {
            "label": "Followers"
          },
          {
            "label": "Assistant replies per day: 10"
          },
          {
            "label": "Support: Priority email"
          }
        ]
      },
      {
        "id": "enterprise",
        "name": "Enterprise",
        "price": "69,99",
        "annualPrice": "671,90",
        "description": "Everything in Pro, plus centralised multi-account management.",
        "features": [
          {
            "label": "Everything in Pro"
          },
          {
            "label": "Included accounts: 3"
          },
          {
            "label": "3 Vinted accounts included. Each extra account: €19.99/month."
          },
          {
            "label": "Multi-account management"
          },
          {
            "label": "Move listings between accounts"
          },
          {
            "label": "Buyer satisfaction (beta)"
          },
          {
            "label": "Assistant replies per day: 30"
          },
          {
            "label": "Support: Priority with call"
          }
        ]
      }
    ],
    recommendation: {"basic":{"why":"The essentials to automate your shop."},"pro":{"why":"AI, automatic offers and analytics to manage your sales."},"enterprise":{"why":"3 Vinted accounts included. Each extra account: €19.99/month."}},
    faqs: [
      [
        "What is Vinbot?",
        "Automation, AI, catalogue and business management in one workspace."
      ],
      [
        "What does the free trial include?",
        "No card · €0 today · We remind you before the trial ends"
      ],
      [
        "What is the difference between plans?",
        "Basic: 150 listings, 30 AI listings/month. Pro: unlimited listings, buyer AI and analytics. 3 Vinted accounts included. Each extra account: €19.99/month."
      ],
      [
        "Which plan supports multiple accounts?",
        "3 Vinted accounts included. Each extra account: €19.99/month."
      ],
      [
        "Is automatic relisting included?",
        "All plans: Automatic relisting. Pro and Enterprise: Peak-hour relisting."
      ],
      [
        "Is Vinbot affiliated with Vinted?",
        "No. Vinbot is independent; use it in accordance with Vinted’s terms."
      ],
      [
        "How do I cancel?",
        "Manage your subscription from your Vinbot account and review the applicable terms."
      ]
    ],
  },
  fr: {
    title: 'Vinbot | Automatisez vos ventes sur Vinted',
    description: 'Automatisez vos ventes sur Vinted avec Vinbot. Gérez vos annonces, utilisez des outils d’IA et gagnez du temps.',
    skip: 'Aller au contenu',
    navHow: 'Comment ça marche',
    navFeatures: "Fonctions et guides",
    navPlans: 'Offres',
    navGuides: 'Guides',
    navFaq: 'Questions',
    login: 'Se connecter',
    configure: "Trouver mon offre",
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    language: 'Changer de langue',
    heroEyebrow: 'VOTRE ASSISTANT POUR VINTED',
    heroTitle: "Faites passer votre activité Vinted au niveau supérieur.",
    heroDescription: "Automatisez vos négociations, créez des annonces avec l’IA, organisez vos envois et gérez votre activité au même endroit.",
    heroPrimary: "Essayer 7 jours gratuitement",
    heroSecondary: 'Découvrez comment ça marche',
    mobileCta: "Essayer 7 jours gratuitement",
    heroNote: "Sans carte · 0 € aujourd’hui · Rappel avant la fin de l’essai",
    statusActive: 'Vinbot est prêt à vous aider',
    plannerEyebrow: "TROUVEZ VOTRE OFFRE",
    plannerTitle: 'Dites-nous comment vous vendez.',
    plannerDescription: 'Répondez à quatre questions et nous vous recommanderons une formule Vinbot adaptée à vos besoins.',
    plannerTrust: 'Les abonnements et changements de formule se gèrent dans votre compte Vinbot.',
    plannerStarting: 'Vous débutez sur Vinted ?',
    startingYes: 'Oui, je débute',
    startingNo: 'Non, je vends déjà',
    plannerVolume: 'Combien d’articles avez-vous publiés ?',
    volumeStarter: 'Jusqu’à 150',
    volumeGrowth: 'De 151 à 500',
    volumeScale: 'Plus de 500',
    plannerAccounts: 'Gérez-vous un seul compte ou plusieurs comptes ?',
    accountsNo: 'Un compte',
    accountsYes: 'Plusieurs comptes',
    plannerAutomation: 'Quel niveau d’automatisation vous faut-il ?',
    automationBasic: 'Outils de base',
    automationSales: 'Automatiser mes ventes',
    automationExclusive: "Offres aux favoris, IA et analyses",
    plannerAction: 'Voir ma recommandation',
    resultEmptyLabel: 'VOTRE CONFIGURATION',
    resultEmptyTitle: 'Trouvez la formule adaptée à vos besoins.',
    resultEmptyText: 'Répondez aux questions pour obtenir une recommandation personnalisée.',
    basicVolumeNote: 'Vous avez indiqué {volume} annonces. Básico en couvre jusqu’à 150 ; Pro accepte un nombre illimité d’annonces.',
    basicAutomationNote: "IA, offres automatiques et analyses pour piloter vos ventes.",
    newFeatures: "Automatisation, IA, catalogue et pilotage de votre activité au même endroit.",
    pricingEyebrow: 'FORMULES VINBOT',
    pricingTitle: 'La formule adaptée à votre façon de vendre.',
    pricingDescription: "Automatisation, IA, catalogue et pilotage de votre activité au même endroit.",
    pricingNote: "Les boutons ouvrent Vinbot pour consulter ou gérer votre abonnement ; ce site ne facture rien et ne modifie aucun forfait.",
    choosePlan: "Essayer 7 jours gratuitement",
    morePopular: "Le plus populaire",
    recommendedForYou: 'Recommandé pour vous',
    monthlyLabel: 'Mensuel',
    annualLabel: 'Annuel (-20 %)',
    billingPeriodLabel: 'Période de facturation',
    annual: '/an',
    pricePerAccount: "1 compte Vinted inclus.",
    enterpriseAccountNote: "3 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois.",
    comingSoon: 'Prochainement',
    comparisonTitle: 'Comparer toutes les fonctionnalités',
    comparisonRegionLabel: 'Tableau comparatif des formules',
    comparisonFeature: 'Fonctionnalité',
    included: 'Incluse',
    notIncluded: 'Non incluse',
    vatIncluded: 'TVA incluse',
    comparisonAccountLabel: "3 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois.",
    comparisonGroups: [
      {
        "title": "Gestion de l’activité",
        "rows": [
          {
            "label": "Annonces actives",
            "values": [
              "150",
              "Illimité",
              "Illimité"
            ]
          },
          {
            "label": "Annonces IA par mois",
            "values": [
              "30",
              "Illimité",
              "Illimité"
            ]
          },
          {
            "label": "Réponses de l’assistant par jour",
            "values": [
              "3",
              "10",
              "30"
            ]
          },
          {
            "label": "Comptes inclus",
            "values": [
              "1",
              "1",
              "3"
            ]
          },
          {
            "label": "Compte supplémentaire",
            "values": [
              false,
              false,
              "19,99 €"
            ]
          },
          {
            "label": "Assistance",
            "values": [
              "E-mail",
              "E-mail prioritaire",
              "Prioritaire avec appel"
            ]
          }
        ]
      },
      {
        "title": "Ventes et automatisation",
        "rows": [
          {
            "label": "Bot négociateur",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "IA de réponse aux acheteurs",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Offres aux favoris",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Relance des conversations",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Annonces et inventaire",
        "rows": [
          {
            "label": "Republication automatique",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Republication aux heures de pointe",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Publication des brouillons",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Lots et rentabilité",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Photos dans le cloud",
            "values": [
              false,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Chats, commandes et envois",
        "rows": [
          {
            "label": "Boîte de chats et offres",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Calendrier des envois",
            "values": [
              true,
              true,
              true
            ]
          },
          {
            "label": "Alertes personnalisées",
            "values": [
              true,
              true,
              true
            ]
          }
        ]
      },
      {
        "title": "Gestion de l’activité",
        "rows": [
          {
            "label": "Analyses et objectifs",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Comptabilité",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Abonnés",
            "values": [
              false,
              true,
              true
            ]
          },
          {
            "label": "Gestion multicomptes",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Transfert d’annonces",
            "values": [
              false,
              false,
              true
            ]
          },
          {
            "label": "Satisfaction des acheteurs (bêta)",
            "values": [
              false,
              false,
              true
            ]
          }
        ]
      }
    ],
    pendingFeaturesNote: "Satisfaction des acheteurs (bêta) — Consultez le NPS estimé.",
    monthly: '/mois',
    basedOn: 'Recommandation selon vos réponses',
    resultPlanLabel: 'FORMULE RECOMMANDÉE',
    closeScreenshot: 'Fermer',
    howEyebrow: 'COMMENT ÇA MARCHE',
    howTitle: 'Vous configurez une fois. Vinbot garde le rythme.',
    howDescription: 'Il ne remplace pas votre jugement : il exécute le travail répétitif selon les règles que vous définissez.',
    stepOneTitle: 'Fixez vos règles',
    stepOneText: 'Choisissez quoi activer, quand agir et quelles limites Vinbot doit respecter.',
    stepTwoTitle: 'Activez votre assistant',
    stepTwoText: 'Préparez votre activité en un seul endroit et vérifiez chaque fonction.',
    stepThreeTitle: 'Consacrez du temps à vendre',
    stepThreeText: 'Vinbot gère les tâches répétitives pendant que vous préparez les commandes et sourcez des articles.',
    guidesEyebrow: 'GUIDES VINBOT',
    guidesTitle: 'Configurez Vinbot étape par étape.',
    guidesDescription: 'Des explications étape par étape et des tutoriels vidéo sont disponibles pour certaines fonctionnalités.',
    videoUpcoming: 'Vidéo prochainement',
    guideExpand: 'Voir l’explication',
    guideWritten: 'Ouvrir le guide écrit',
    guideSteps: 'Étapes de configuration',
    guideTip: 'Conseil',
    guideVideo: 'Tutoriel vidéo',
    zoomScreenshot: 'Agrandir la capture',
    faqEyebrow: 'QUESTIONS FRÉQUENTES',
    faqTitle: 'Tout est clair avant de commencer.',
    faqDescription: "Les réponses à vos questions sur les offres, l’automatisation et la gestion de votre abonnement.",
    finalEyebrow: 'VINBOT EST PRÊT QUAND VOUS L’ÊTES',
    finalTitle: 'Laissez Vinbot gérer le travail répétitif.',
    finalDescription: 'Accédez à l’application, définissez vos règles et découvrez quelles parties de votre activité vous pouvez simplifier dès aujourd’hui.',
    finalAction: "Essayer 7 jours gratuitement",
    finalSecondary: "Trouver mon offre",
    finalNote: 'Les abonnements, paiements et changements de formule sont gérés directement dans votre compte Vinbot.',
    footerTagline: 'Votre assistant d’automatisation pour Vinted.',
    footerNotice: 'Vinbot est un outil indépendant et n’est pas affilié à Vinted.',
    footerProduct: 'Produit',
    footerAccess: 'Accès',
    footerLegal: 'Légal',
    footerPrivacy: 'Confidentialité',
    footerTerms: 'Conditions',
    footerContact: 'Contact',
    plans: [
      {
        "id": "basic",
        "name": "Basique",
        "price": "29,99",
        "annualPrice": "287,90",
        "description": "L’essentiel pour automatiser votre boutique.",
        "features": [
          {
            "label": "Annonces actives: 150"
          },
          {
            "label": "Annonces IA par mois: 30"
          },
          {
            "label": "Bot négociateur"
          },
          {
            "label": "Republication automatique"
          },
          {
            "label": "Boîte de chats et offres"
          },
          {
            "label": "Calendrier des envois"
          },
          {
            "label": "Alertes personnalisées"
          },
          {
            "label": "Réponses de l’assistant par jour: 3"
          },
          {
            "label": "Assistance: E-mail"
          }
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "price": "49,99",
        "annualPrice": "479,90",
        "description": "IA, offres automatiques et analyses pour piloter vos ventes.",
        "features": [
          {
            "label": "Annonces actives: Illimité"
          },
          {
            "label": "Annonces IA par mois: Illimité"
          },
          {
            "label": "Bot négociateur"
          },
          {
            "label": "IA de réponse aux acheteurs"
          },
          {
            "label": "Offres aux favoris"
          },
          {
            "label": "Relance des conversations"
          },
          {
            "label": "Republication automatique"
          },
          {
            "label": "Republication aux heures de pointe"
          },
          {
            "label": "Publication des brouillons"
          },
          {
            "label": "Lots et rentabilité"
          },
          {
            "label": "Photos dans le cloud"
          },
          {
            "label": "Boîte de chats et offres"
          },
          {
            "label": "Calendrier des envois"
          },
          {
            "label": "Alertes personnalisées"
          },
          {
            "label": "Analyses et objectifs"
          },
          {
            "label": "Comptabilité"
          },
          {
            "label": "Abonnés"
          },
          {
            "label": "Réponses de l’assistant par jour: 10"
          },
          {
            "label": "Assistance: E-mail prioritaire"
          }
        ]
      },
      {
        "id": "enterprise",
        "name": "Enterprise",
        "price": "69,99",
        "annualPrice": "671,90",
        "description": "Tout Pro, avec la gestion centralisée de plusieurs comptes.",
        "features": [
          {
            "label": "Tout Pro"
          },
          {
            "label": "Comptes inclus: 3"
          },
          {
            "label": "3 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."
          },
          {
            "label": "Gestion multicomptes"
          },
          {
            "label": "Transfert d’annonces"
          },
          {
            "label": "Satisfaction des acheteurs (bêta)"
          },
          {
            "label": "Réponses de l’assistant par jour: 30"
          },
          {
            "label": "Assistance: Prioritaire avec appel"
          }
        ]
      }
    ],
    recommendation: {"basic":{"why":"L’essentiel pour automatiser votre boutique."},"pro":{"why":"IA, offres automatiques et analyses pour piloter vos ventes."},"enterprise":{"why":"3 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."}},
    faqs: [
      [
        "Qu’est-ce que Vinbot ?",
        "Automatisation, IA, catalogue et pilotage de votre activité au même endroit."
      ],
      [
        "Que comprend l’essai gratuit ?",
        "Sans carte · 0 € aujourd’hui · Rappel avant la fin de l’essai"
      ],
      [
        "Quelles différences entre les formules ?",
        "Basique : 150 annonces, 30 avec IA/mois. Pro : annonces illimitées, IA acheteurs et analyses. 3 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."
      ],
      [
        "Quelle formule permet plusieurs comptes ?",
        "3 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."
      ],
      [
        "La republication automatique est-elle incluse ?",
        "Toutes les formules : Republication automatique. Pro et Enterprise : Republication aux heures de pointe."
      ],
      [
        "Vinbot est-il affilié à Vinted ?",
        "Non. Vinbot est indépendant ; respectez les conditions de Vinted."
      ],
      [
        "Comment résilier ?",
        "Gérez votre abonnement depuis votre compte Vinbot et consultez les conditions applicables."
      ]
    ],
  },
};

const productContent = {
  "es": {
    "heading": "Todo lo que puedes hacer con Vinbot",
    "description": "Automatización, IA, catálogo y control de tu negocio en una sola plataforma.",
    "videoTitle": "Descubre cómo funciona Vinbot",
    "videoDescription": "Mira la presentación de todas las herramientas y cómo utilizarlas.",
    "trial": "Probar 7 días gratis",
    "trialNote": "Sin tarjeta · 0 € hoy · Te avisamos antes de que termine la prueba",
    "groups": [
      {
        "title": "Ventas y automatización",
        "items": [
          {
            "title": "Bot negociador",
            "description": "Acepta ofertas que cumplen tus reglas y contraoferta sin bajar de tu mínimo.",
            "icon": "handshake",
            "plan": "Todos los planes"
          },
          {
            "title": "IA que responde a compradores",
            "description": "Resuelve dudas usando datos y fotos del anuncio; si no está segura, te deja el chat.",
            "icon": "sparkles",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Ofertas a favoritos",
            "description": "Envía mensajes u ofertas a interesados, incluida una propuesta por varios artículos.",
            "icon": "heart",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Seguimiento de chats fríos",
            "description": "Envía un recordatorio respetuoso a conversaciones pendientes.",
            "icon": "message-circle",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Atención posventa",
            "description": "Agradece la compra y configura mensajes de envío y entrega.",
            "icon": "star",
            "plan": ""
          }
        ]
      },
      {
        "title": "Anuncios e inventario",
        "items": [
          {
            "title": "Anuncios con IA desde fotos",
            "description": "Genera títulos, descripciones SEO, marca, talla, estado, colores y medidas verificables.",
            "icon": "wand-sparkles",
            "plan": "Todos los planes"
          },
          {
            "title": "Republicación automática",
            "description": "Renueva artículos según tu frecuencia, selección y límites.",
            "icon": "refresh-cw",
            "plan": "Todos los planes"
          },
          {
            "title": "Republicación en horas punta",
            "description": "Programa renovaciones en momentos de mayor actividad.",
            "icon": "clock",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Publicación de borradores",
            "description": "Publica progresivamente tus borradores pendientes con un botón.",
            "icon": "rocket",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Inventario",
            "description": "Organiza y consulta tus artículos y su actividad.",
            "icon": "package-search",
            "plan": ""
          },
          {
            "title": "Lotes y rentabilidad",
            "description": "Agrupa artículos y comprueba el rendimiento de cada lote de compra.",
            "icon": "layers",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Fotos en la nube",
            "description": "Recupera imágenes para crear o rehacer anuncios.",
            "icon": "images",
            "plan": "Pro y Enterprise"
          }
        ]
      },
      {
        "title": "Chats, pedidos y envíos",
        "items": [
          {
            "title": "Bandeja de chats y ofertas",
            "description": "Filtra conversaciones y comprueba qué resolvió el bot y qué requiere tu atención.",
            "icon": "inbox",
            "plan": "Todos los planes"
          },
          {
            "title": "Calendario de envíos",
            "description": "Consulta las fechas límite y los pedidos para enviar hoy.",
            "icon": "calendar",
            "plan": "Todos los planes"
          },
          {
            "title": "Avisos personalizados",
            "description": "Elige avisos de ventas, ofertas, favoritos y próximos vencimientos.",
            "icon": "bell",
            "plan": "Todos los planes"
          }
        ]
      },
      {
        "title": "Gestión del negocio",
        "items": [
          {
            "title": "Analíticas y objetivos",
            "description": "Consulta la evolución de tu actividad y tus objetivos.",
            "icon": "chart-no-axes-combined",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Contabilidad",
            "description": "Controla ingresos, gastos y rentabilidad.",
            "icon": "calculator",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Seguidores",
            "description": "Consulta las herramientas de gestión de seguidores.",
            "icon": "users",
            "plan": "Pro y Enterprise"
          },
          {
            "title": "Asistente integrado",
            "description": "3, 10 o 30 respuestas diarias según el plan; distinto de la IA que atiende compradores.",
            "icon": "bot",
            "plan": "Todos los planes"
          },
          {
            "title": "Gestión multicuenta",
            "description": "Tres cuentas incluidas y una bandeja unificada en Enterprise.",
            "icon": "layers-3",
            "plan": "Enterprise"
          },
          {
            "title": "Mover anuncios entre cuentas",
            "description": "Traslada artículos entre cuentas autorizadas sin volver a prepararlos manualmente.",
            "icon": "arrow-left-right",
            "plan": "Enterprise"
          },
          {
            "title": "Satisfacción de compradores (beta)",
            "description": "Consulta el NPS estimado.",
            "icon": "star",
            "plan": "Enterprise"
          }
        ]
      },
      {
        "title": "Control y privacidad",
        "items": [
          {
            "title": "Modo privado",
            "description": "Oculta nombres de compradores y datos de cuentas al compartir pantalla.",
            "icon": "eye-off",
            "plan": ""
          },
          {
            "title": "Desde el móvil",
            "description": "Instala Vinbot como aplicación web y consulta tu actividad.",
            "icon": "smartphone",
            "plan": ""
          }
        ]
      }
    ]
  },
  "ca": {
    "heading": "Tot el que pots fer amb Vinbot",
    "description": "Automatització, IA, catàleg i control del negoci en una sola plataforma.",
    "videoTitle": "Descobreix com funciona Vinbot",
    "videoDescription": "Mira la presentació de totes les eines i com utilitzar-les.",
    "trial": "Prova 7 dies gratis",
    "trialNote": "Sense targeta · 0 € avui · T’avisem abans que acabi la prova",
    "groups": [
      {
        "title": "Vendes i automatització",
        "items": [
          {
            "title": "Bot negociador",
            "description": "Accepta ofertes segons les teves regles i fa contraofertes sense baixar del mínim.",
            "icon": "handshake",
            "plan": "Tots els plans"
          },
          {
            "title": "IA que respon compradors",
            "description": "Resol dubtes amb dades i fotos de l’anunci; si no està segura, et deixa el xat.",
            "icon": "sparkles",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Ofertes a favorits",
            "description": "Envia missatges o ofertes a interessats, inclosa una proposta per diversos articles.",
            "icon": "heart",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Seguiment de xats freds",
            "description": "Envia un recordatori respectuós a converses pendents.",
            "icon": "message-circle",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Atenció postvenda",
            "description": "Agraeix la compra i configura missatges d’enviament i lliurament.",
            "icon": "star",
            "plan": ""
          }
        ]
      },
      {
        "title": "Anuncis i inventari",
        "items": [
          {
            "title": "Anuncis amb IA des de fotos",
            "description": "Genera títols, descripcions SEO, marca, talla, estat, colors i mesures verificables.",
            "icon": "wand-sparkles",
            "plan": "Tots els plans"
          },
          {
            "title": "Republicació automàtica",
            "description": "Renova articles segons la freqüència, selecció i límits.",
            "icon": "refresh-cw",
            "plan": "Tots els plans"
          },
          {
            "title": "Republicació en hores punta",
            "description": "Programa renovacions en moments de més activitat.",
            "icon": "clock",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Publicació d’esborranys",
            "description": "Publica progressivament els esborranys pendents amb un botó.",
            "icon": "rocket",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Inventari",
            "description": "Organitza i consulta els articles i l’activitat.",
            "icon": "package-search",
            "plan": ""
          },
          {
            "title": "Lots i rendibilitat",
            "description": "Agrupa articles i comprova el rendiment de cada lot de compra.",
            "icon": "layers",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Fotos al núvol",
            "description": "Recupera imatges per crear o refer anuncis.",
            "icon": "images",
            "plan": "Pro i Enterprise"
          }
        ]
      },
      {
        "title": "Xats, comandes i enviaments",
        "items": [
          {
            "title": "Safata de xats i ofertes",
            "description": "Filtra converses i comprova què ha resolt el bot i què requereix atenció.",
            "icon": "inbox",
            "plan": "Tots els plans"
          },
          {
            "title": "Calendari d’enviaments",
            "description": "Consulta dates límit i comandes per enviar avui.",
            "icon": "calendar",
            "plan": "Tots els plans"
          },
          {
            "title": "Avisos personalitzats",
            "description": "Tria avisos de vendes, ofertes, favorits i venciments.",
            "icon": "bell",
            "plan": "Tots els plans"
          }
        ]
      },
      {
        "title": "Gestió del negoci",
        "items": [
          {
            "title": "Analítiques i objectius",
            "description": "Consulta l’evolució de l’activitat i els objectius.",
            "icon": "chart-no-axes-combined",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Comptabilitat",
            "description": "Controla ingressos, despeses i rendibilitat.",
            "icon": "calculator",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Seguidors",
            "description": "Consulta les eines de gestió de seguidors.",
            "icon": "users",
            "plan": "Pro i Enterprise"
          },
          {
            "title": "Assistent integrat",
            "description": "3, 10 o 30 respostes diàries segons el pla; diferent de la IA que atén compradors.",
            "icon": "bot",
            "plan": "Tots els plans"
          },
          {
            "title": "Gestió multicomptes",
            "description": "Tres comptes inclosos i una safata unificada a Enterprise.",
            "icon": "layers-3",
            "plan": "Enterprise"
          },
          {
            "title": "Mou anuncis entre comptes",
            "description": "Trasllada articles entre comptes autoritzats sense tornar-los a preparar manualment.",
            "icon": "arrow-left-right",
            "plan": "Enterprise"
          },
          {
            "title": "Satisfacció de compradors (beta)",
            "description": "Consulta l’NPS estimat.",
            "icon": "star",
            "plan": "Enterprise"
          }
        ]
      },
      {
        "title": "Control i privacitat",
        "items": [
          {
            "title": "Mode privat",
            "description": "Oculta noms de compradors i dades de comptes quan comparteixes pantalla.",
            "icon": "eye-off",
            "plan": ""
          },
          {
            "title": "Des del mòbil",
            "description": "Instal·la Vinbot com a aplicació web i consulta l’activitat.",
            "icon": "smartphone",
            "plan": ""
          }
        ]
      }
    ]
  },
  "en": {
    "heading": "Everything you can do with Vinbot",
    "description": "Automation, AI, catalogue and business management in one workspace.",
    "videoTitle": "Discover how Vinbot works",
    "videoDescription": "Watch the product presentation and learn how to use the tools.",
    "trial": "Start your 7-day free trial",
    "trialNote": "No card · €0 today · We remind you before the trial ends",
    "groups": [
      {
        "title": "Sales and automation",
        "items": [
          {
            "title": "Negotiation bot",
            "description": "Accepts offers meeting your rules and counters others without going below your minimum.",
            "icon": "handshake",
            "plan": "All plans"
          },
          {
            "title": "AI buyer replies",
            "description": "Answers using listing data and photos; leaves the chat to you if uncertain.",
            "icon": "sparkles",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Offers to favourites",
            "description": "Send messages or offers to interested buyers, including bundle offers.",
            "icon": "heart",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Cold chat follow-up",
            "description": "Send a respectful reminder to stalled conversations.",
            "icon": "message-circle",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "After-sales messages",
            "description": "Thank buyers and configure shipping and delivery updates.",
            "icon": "star",
            "plan": ""
          }
        ]
      },
      {
        "title": "Listings and inventory",
        "items": [
          {
            "title": "AI listings from photos",
            "description": "Generate titles, SEO descriptions, brand, size, condition, colours and verifiable measurements.",
            "icon": "wand-sparkles",
            "plan": "All plans"
          },
          {
            "title": "Automatic relisting",
            "description": "Renew items according to your frequency, selection and limits.",
            "icon": "refresh-cw",
            "plan": "All plans"
          },
          {
            "title": "Peak-hour relisting",
            "description": "Schedule renewals for periods of higher activity.",
            "icon": "clock",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Publish drafts",
            "description": "Publish pending drafts progressively with one button.",
            "icon": "rocket",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Inventory",
            "description": "Organise and view your items and activity.",
            "icon": "package-search",
            "plan": ""
          },
          {
            "title": "Purchase lots and profitability",
            "description": "Group items and check the return on each purchase lot.",
            "icon": "layers",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Cloud photo library",
            "description": "Retrieve images for creating or rebuilding listings.",
            "icon": "images",
            "plan": "Pro and Enterprise"
          }
        ]
      },
      {
        "title": "Chats, orders and shipping",
        "items": [
          {
            "title": "Chats and offers inbox",
            "description": "Filter conversations and see what the bot resolved and what needs attention.",
            "icon": "inbox",
            "plan": "All plans"
          },
          {
            "title": "Shipping calendar",
            "description": "See deadlines and the orders to send today.",
            "icon": "calendar",
            "plan": "All plans"
          },
          {
            "title": "Custom alerts",
            "description": "Choose alerts for sales, offers, favourites and upcoming deadlines.",
            "icon": "bell",
            "plan": "All plans"
          }
        ]
      },
      {
        "title": "Business management",
        "items": [
          {
            "title": "Analytics and goals",
            "description": "Track sales activity and progress towards goals.",
            "icon": "chart-no-axes-combined",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Accounting",
            "description": "Track income, expenses and profitability.",
            "icon": "calculator",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Followers",
            "description": "Access follower management tools.",
            "icon": "users",
            "plan": "Pro and Enterprise"
          },
          {
            "title": "Built-in assistant",
            "description": "3, 10 or 30 replies per day by plan; separate from buyer-reply AI.",
            "icon": "bot",
            "plan": "All plans"
          },
          {
            "title": "Multi-account management",
            "description": "Three accounts included and a unified inbox with Enterprise.",
            "icon": "layers-3",
            "plan": "Enterprise"
          },
          {
            "title": "Move listings between accounts",
            "description": "Transfer items between authorised accounts without preparing each listing again.",
            "icon": "arrow-left-right",
            "plan": "Enterprise"
          },
          {
            "title": "Buyer satisfaction (beta)",
            "description": "View estimated NPS.",
            "icon": "star",
            "plan": "Enterprise"
          }
        ]
      },
      {
        "title": "Control and privacy",
        "items": [
          {
            "title": "Private mode",
            "description": "Hide buyer names and account details when sharing your screen.",
            "icon": "eye-off",
            "plan": ""
          },
          {
            "title": "Mobile access",
            "description": "Install Vinbot as a web app and check your activity.",
            "icon": "smartphone",
            "plan": ""
          }
        ]
      }
    ]
  },
  "fr": {
    "heading": "Tout ce que Vinbot vous permet de faire",
    "description": "Automatisation, IA, catalogue et pilotage de votre activité au même endroit.",
    "videoTitle": "Découvrez comment fonctionne Vinbot",
    "videoDescription": "Regardez la présentation des outils et de leur fonctionnement.",
    "trial": "Essayer 7 jours gratuitement",
    "trialNote": "Sans carte · 0 € aujourd’hui · Rappel avant la fin de l’essai",
    "groups": [
      {
        "title": "Ventes et automatisation",
        "items": [
          {
            "title": "Bot négociateur",
            "description": "Accepte les offres conformes à vos règles et contre-propose sans descendre sous votre minimum.",
            "icon": "handshake",
            "plan": "Toutes les formules"
          },
          {
            "title": "IA de réponse aux acheteurs",
            "description": "Répond avec les données et photos de l’annonce ; vous laisse le chat en cas de doute.",
            "icon": "sparkles",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Offres aux favoris",
            "description": "Envoie des messages ou offres aux acheteurs intéressés, y compris des offres groupées.",
            "icon": "heart",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Relance des conversations",
            "description": "Envoie un rappel respectueux aux conversations en attente.",
            "icon": "message-circle",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Messages après-vente",
            "description": "Remerciez l’acheteur et configurez les messages d’envoi et de livraison.",
            "icon": "star",
            "plan": ""
          }
        ]
      },
      {
        "title": "Annonces et inventaire",
        "items": [
          {
            "title": "Annonces IA à partir de photos",
            "description": "Génère titre, description SEO, marque, taille, état, couleurs et mesures vérifiables.",
            "icon": "wand-sparkles",
            "plan": "Toutes les formules"
          },
          {
            "title": "Republication automatique",
            "description": "Renouvelle les articles selon vos réglages, sélection et limites.",
            "icon": "refresh-cw",
            "plan": "Toutes les formules"
          },
          {
            "title": "Republication aux heures de pointe",
            "description": "Planifie les renouvellements pendant les périodes de forte activité.",
            "icon": "clock",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Publication des brouillons",
            "description": "Publie progressivement les brouillons en attente en un clic.",
            "icon": "rocket",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Inventaire",
            "description": "Consultez et organisez vos articles et leur activité.",
            "icon": "package-search",
            "plan": ""
          },
          {
            "title": "Lots et rentabilité",
            "description": "Regroupez les articles et mesurez la rentabilité de chaque lot d’achat.",
            "icon": "layers",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Photos dans le cloud",
            "description": "Retrouvez vos photos pour créer ou refaire des annonces.",
            "icon": "images",
            "plan": "Pro et Enterprise"
          }
        ]
      },
      {
        "title": "Chats, commandes et envois",
        "items": [
          {
            "title": "Boîte de chats et offres",
            "description": "Filtrez les échanges et identifiez les conversations qui nécessitent votre attention.",
            "icon": "inbox",
            "plan": "Toutes les formules"
          },
          {
            "title": "Calendrier des envois",
            "description": "Consultez les dates limites et les commandes à envoyer aujourd’hui.",
            "icon": "calendar",
            "plan": "Toutes les formules"
          },
          {
            "title": "Alertes personnalisées",
            "description": "Choisissez les alertes pour ventes, offres, favoris et échéances.",
            "icon": "bell",
            "plan": "Toutes les formules"
          }
        ]
      },
      {
        "title": "Gestion de l’activité",
        "items": [
          {
            "title": "Analyses et objectifs",
            "description": "Suivez votre activité et votre progression vers vos objectifs.",
            "icon": "chart-no-axes-combined",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Comptabilité",
            "description": "Suivez revenus, dépenses et rentabilité.",
            "icon": "calculator",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Abonnés",
            "description": "Accédez aux outils de gestion des abonnés.",
            "icon": "users",
            "plan": "Pro et Enterprise"
          },
          {
            "title": "Assistant intégré",
            "description": "3, 10 ou 30 réponses par jour selon la formule, distinct de l’IA qui répond aux acheteurs.",
            "icon": "bot",
            "plan": "Toutes les formules"
          },
          {
            "title": "Gestion multicomptes",
            "description": "Trois comptes inclus et boîte de réception unifiée avec Enterprise.",
            "icon": "layers-3",
            "plan": "Enterprise"
          },
          {
            "title": "Transfert d’annonces",
            "description": "Déplacez les articles entre comptes autorisés sans les préparer à nouveau.",
            "icon": "arrow-left-right",
            "plan": "Enterprise"
          },
          {
            "title": "Satisfaction des acheteurs (bêta)",
            "description": "Consultez le NPS estimé.",
            "icon": "star",
            "plan": "Enterprise"
          }
        ]
      },
      {
        "title": "Contrôle et confidentialité",
        "items": [
          {
            "title": "Mode privé",
            "description": "Masquez les noms des acheteurs et les données de compte lors du partage d’écran.",
            "icon": "eye-off",
            "plan": ""
          },
          {
            "title": "Accès mobile",
            "description": "Installez Vinbot comme application web et suivez votre activité.",
            "icon": "smartphone",
            "plan": ""
          }
        ]
      }
    ]
  }
};
function renderProductFeatures() {
  const d = productContent[activeLocale];
  document.querySelector('#product-title').textContent = d.heading;
  document.querySelector('#product-description').textContent = d.description;
  const root = document.querySelector('#product-groups');
  const jump = document.querySelector('#product-jump');
  if (jump) {
    jump.setAttribute('aria-label', presentationCopy[activeLocale].nav);
    jump.replaceChildren(...d.groups.map((group,index) => {const a=document.createElement('a');a.href='#product-group-'+index;a.textContent=group.title;return a;}));
  }
  root.replaceChildren(...d.groups.map((group,index) => {
    const section = document.createElement('section');
    section.className = 'product-group';
    section.id = 'product-group-' + index;
    const title = document.createElement('h3');
    title.textContent = group.title;
    const grid = document.createElement('div');
    grid.className = 'product-grid';
    for (const item of group.items) {
      const card = document.createElement('article');
      card.className = 'product-feature';
      const heading = document.createElement('h4');
      heading.textContent = item.title;
      const description = document.createElement('p');
      description.textContent = item.description;
      const symbol = document.createElement('span');
      symbol.className = 'product-symbol';
      symbol.append(makeIcon(item.icon));
      card.append(symbol, heading);
      if (item.plan) {
        const plan = document.createElement('small');
        plan.className = 'product-plan';
        plan.textContent = item.plan;
        card.append(plan);
      }
      card.append(description);
      grid.append(card);
    }
    const images = ['04-negociador.png','01-borradores-ia.png','06-inventario-demo.png','02-renovaciones.png','03-respuestas-likes.png']; 
    const groupTitle = group.title.toLowerCase();
    const imageName = /negoci|vente|sales|vendes|automat/.test(groupTitle) ? images[0] : /anunci|catalog|annonce|listing|catàleg/.test(groupTitle) ? images[1] : /invent|gesti|management|gestion|business/.test(groupTitle) ? images[2] : /chat|messag|missatg|convers/.test(groupTitle) ? images[4] : /renov|renew/.test(groupTitle) ? images[3] : null;
    const head = document.createElement('div'); head.className='product-group-heading';
    const number = document.createElement('span'); number.className='product-index'; number.textContent=String(index+1).padStart(2,'0');
    head.append(number,title); section.append(head);
    if(imageName && !root.querySelector('[data-group-preview="'+imageName+'"]')) {
      const figure=document.createElement('button'); figure.type='button'; figure.className='product-preview'; figure.dataset.screenshot=''; figure.dataset.groupPreview=imageName;
      const image=document.createElement('img'); image.src='/assets/vinbot/screenshots/'+imageName; image.alt=group.title; image.loading='lazy'; image.decoding='async'; figure.append(image); section.append(figure);
    }
    section.append(grid);
    return section;
  }));
}
const presentationCopy = {
  "es": {
    "kicker": "VINBOT EN ACCIÓN",
    "title": "Descubre cómo funciona Vinbot",
    "description": "Conoce las herramientas que te ayudan a automatizar y gestionar tu tienda.",
    "caption": "Captura de demostración",
    "placeholder": "Aquí irá el vídeo de presentación",
    "pending": "Vista previa · Pendiente del archivo definitivo",
    "benefits": "Automatización · IA · Gestión de ventas",
    "explore": "Explorar funciones",
    "watch": "Ver cómo funciona",
    "trial": "Sin tarjeta · 0 € hoy",
    "nav": "Funciones",
    "alt": "Inventario de Vinbot con datos de demostración"
  },
  "ca": {
    "kicker": "VINBOT EN ACCIÓ",
    "title": "Descobreix com funciona Vinbot",
    "description": "Coneix les eines que t’ajuden a automatitzar i gestionar la botiga.",
    "caption": "Captura de demostració",
    "placeholder": "Aquí anirà el vídeo de presentació",
    "pending": "Vista prèvia · Pendent de l’arxiu definitiu",
    "benefits": "Automatització · IA · Gestió de vendes",
    "explore": "Explorar funcions",
    "watch": "Veure com funciona",
    "trial": "Sense targeta · 0 € avui",
    "nav": "Funcions",
    "alt": "Inventari de Vinbot amb dades de demostració"
  },
  "en": {
    "kicker": "VINBOT IN ACTION",
    "title": "See how Vinbot works",
    "description": "Explore the tools that help automate and manage your shop.",
    "caption": "Demo screenshot",
    "placeholder": "The product video will appear here",
    "pending": "Preview · Awaiting the final video",
    "benefits": "Automation · AI · Sales management",
    "explore": "Explore features",
    "watch": "See how it works",
    "trial": "No card · €0 today",
    "nav": "Features",
    "alt": "Vinbot inventory with demonstration data"
  },
  "fr": {
    "kicker": "VINBOT EN ACTION",
    "title": "Découvrez comment fonctionne Vinbot",
    "description": "Découvrez les outils pour automatiser et gérer votre boutique.",
    "caption": "Capture de démonstration",
    "placeholder": "La vidéo de présentation apparaîtra ici",
    "pending": "Aperçu · En attente de la vidéo finale",
    "benefits": "Automatisation · IA · Gestion des ventes",
    "explore": "Explorer les fonctions",
    "watch": "Voir comment ça marche",
    "trial": "Sans carte · 0 € aujourd’hui",
    "nav": "Fonctionnalités",
    "alt": "Inventaire Vinbot avec données de démonstration"
  }
};
async function setUpPresentation() {
  const section = document.querySelector('#presentacion');
  if (!section) return;
  const d = presentationCopy[activeLocale];
  const video = section.querySelector('video');
  const preview = section.querySelector('.hero-demo-preview');
  const placeholder = section.querySelector('.hero-video-placeholder');
  const image = section.querySelector('#presentation-image');
  const isPreview = location.hostname.endsWith('.app.github.dev') || location.hostname === 'localhost' || location.hostname === '127.0.0.1' || (location.hostname.endsWith('.pages.dev') && new URLSearchParams(location.search).get('preview') === '1');
  for (const [id, value] of Object.entries({
    'presentation-kicker':d.kicker,'presentation-title':d.title,'presentation-image-caption':d.caption,
    'presentation-placeholder-title':d.placeholder,'presentation-placeholder-note':d.pending,
    'presentation-benefits':d.benefits
  })) document.getElementById(id).textContent = value;
  section.querySelector('.presentation-description').textContent = d.description;
  const explore = section.querySelector('#presentation-explore');
  explore.replaceChildren(document.createTextNode(d.explore+' '),makeIcon('arrow-down-right'));
  image.alt = d.alt;
  if (activeLocale !== 'es') {
    image.addEventListener('error', () => { image.src = '/assets/vinbot/screenshots/06-inventario-demo.png'; }, {once:true});
    image.src = '/assets/inventario-vinbot-demo-' + activeLocale + '.png';
  }
  placeholder.hidden = !isPreview;
  const showPreview = () => { video.hidden = true; preview.hidden = false; placeholder.hidden = !isPreview; };
  video.addEventListener('error', showPreview);
  try {
    const response = await fetch('/content/presentation.json', {cache:'no-cache'});
    if (!response.ok) return;
    const config = await response.json();
    const videoLocale = config.videos?.[activeLocale]?.src ? activeLocale : 'es';
    const entry = config.videos?.[videoLocale];
    if (!entry?.src) return;
    const url = new URL(entry.src, location.origin);
    if (url.origin !== location.origin) return; // Public preview only loads first-party video; external hosting needs a separate reviewed integration.
    const head = await fetch(url.href, {method:'HEAD'});
    if (!head.ok || !/^video\//i.test(head.headers.get('content-type') || '')) return;
    video.src = url.href;
    video.poster = entry.poster && new URL(entry.poster, location.origin).origin === location.origin ? entry.poster : image.src;
    if (entry.captions && new URL(entry.captions, location.origin).origin === location.origin) {
      const track = document.createElement('track');
      track.kind = 'captions'; track.src = entry.captions;
      track.srclang = videoLocale; track.label = localeNames[videoLocale];
      video.append(track);
    }
    preview.hidden = true; video.hidden = false;
  } catch (error) { showPreview(); console.warn('Vinbot presentation unavailable.', error); }
}

function pathForLocale(locale) {
  const hash = window.location.hash || '';
  // Keep the landing portable across static hosts. Locale subpaths need
  // rewrite rules that are not available on every deployment target.
  const params = new URLSearchParams(location.search);
  params.set('lang', locale);
  return '/?' + params.toString() + hash;
}

function setText(element, value) {
  if (element) element.textContent = value || '';
}

function setLabel(element, value) {
  if (!element) return;
  const icon = element.querySelector(':scope > i');
  if (icon) {
    element.replaceChildren(document.createTextNode((value || '') + ' '), icon);
    return;
  }
  element.textContent = value || '';
}

function applyCopy(pageCopy) {
  document.documentElement.lang = activeLocale;
  document.title = pageCopy.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', pageCopy.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageCopy.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageCopy.description);

  document.querySelectorAll('[data-copy]').forEach(element => {
    const value = pageCopy[element.dataset.copy];
    if (typeof value !== 'string') return;
    if (element.matches('a.button, button.button')) setLabel(element, value);
    else setText(element, value);
  });

  document.querySelector('.menu-toggle')?.setAttribute('aria-label', pageCopy.menuOpen);
  document.querySelector('.language-trigger')?.setAttribute('aria-label', pageCopy.language);
  document.querySelector('.screenshot-dialog-close')?.setAttribute('aria-label', pageCopy.closeScreenshot);
  document.querySelector('.screenshot-dialog')?.setAttribute('aria-label', pageCopy.zoomScreenshot);
}

function renderLanguageSwitchers(pageCopy) {
  document.querySelectorAll('[data-language-switcher]').forEach(switcher => {
    const trigger = switcher.querySelector('.language-trigger');
    const activeName = switcher.querySelector('[data-language-current-name]');
    const activeFlag = switcher.querySelector('[data-language-current-flag]');
    if (trigger) trigger.setAttribute('aria-label', pageCopy.language);
    if (activeName) activeName.textContent = localeNames[activeLocale];
    if (activeFlag) activeFlag.src = '/assets/flags/' + activeLocale + '.svg';

    switcher.querySelectorAll('.language-option').forEach(option => {
      const selected = option.dataset.locale === activeLocale;
      option.setAttribute('aria-checked', String(selected));
      option.classList.toggle('is-active', selected);
      option.addEventListener('click', () => window.location.assign(pathForLocale(option.dataset.locale)));
    });

    const options = switcher.querySelector('.language-options');
    trigger?.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      if (options) options.hidden = isOpen;
    });
  });

  document.addEventListener('click', event => {
    document.querySelectorAll('[data-language-switcher]').forEach(switcher => {
      if (switcher.contains(event.target)) return;
      switcher.querySelector('.language-trigger')?.setAttribute('aria-expanded', 'false');
      const options = switcher.querySelector('.language-options');
      if (options) options.hidden = true;
    });
  });
}

function makeIcon(name) {
  const icon = document.createElement('i');
  icon.setAttribute('data-lucide', name);
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function normaliseItems(landing) {
  const catalogue = Array.isArray(landing.feature_catalog) ? landing.feature_catalog : [];
  const blocks = Array.isArray(landing.feature_blocks) ? landing.feature_blocks : [];
  const items = catalogue.map(entry => {
    const catalogId = typeof entry.href === 'string' ? entry.href.slice(1) : '';
    const profile = featureProfiles.find(item => item.catalogId === catalogId);
    if (!profile) {
      console.error(`Vinbot has no guide profile for "${catalogId}".`);
      return null;
    }
    const block = blocks.find(item => item.id === profile.blockId);
    if (!entry || !block) {
      console.error(`Vinbot feature content is missing for "${profile.id}".`);
      return {
        ...profile,
        title: entry.title || profile.id,
        description: entry.description || '',
        longDescription: entry.description || '',
        points: [],
        stepScreenshots: [],
        closing: '',
        videoUrl: '',
      };
    }
    return {
      ...profile,
      title: entry.title,
      description: entry.description || '',
      longDescription: block.text || entry.description || '',
      points: Array.isArray(block.points) ? block.points : [],
      stepScreenshots: Array.isArray(block.step_screenshots) ? block.step_screenshots : [],
      closing: block.closing || '',
      videoUrl: profile.videoUrls?.[activeLocale] || block.video_url_by_locale?.[activeLocale] || block.video_url || '',
    };
  });
  const validItems = items.filter(item => item !== null);
  if (validItems.length !== featureProfiles.length) {
    console.error(`Vinbot expected ${featureProfiles.length} guide cards but found ${validItems.length}.`);
  }
  return validItems;
}

function screenshotButton(src, alt, copy) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'screenshot-button';
  button.dataset.screenshot = '';
  button.setAttribute('aria-label', `${copy.zoomScreenshot}: ${alt}`);
  const image = document.createElement('img');
  image.src = src;
  image.alt = alt;
  image.loading = 'lazy';
  button.append(image);
  return button;
}

function renderPricing(pageCopy, recommendedPlanId = selectedRecommendedPlan) {
  const grid = document.querySelector('#pricing-grid');
  if (!grid) return;
  selectedRecommendedPlan = recommendedPlanId;
  grid.replaceChildren(...pageCopy.plans.map(plan => {
    const card = document.createElement('article');
    card.className = `pricing-card${plan.id === recommendedPlanId ? ' is-recommended' : ''}`;
    card.dataset.planId = plan.id;
    const badges = document.createElement('div');
    badges.className = 'pricing-badges';
    if (plan.id === 'pro') {
      const badge = document.createElement('p');
      badge.className = 'pricing-badge pricing-badge--popular';
      badge.textContent = pageCopy.morePopular;
      badges.append(badge);
    }
    if (plan.id === recommendedPlanId) {
      const badge = document.createElement('p');
      badge.className = 'pricing-badge pricing-badge--recommended';
      badge.textContent = pageCopy.recommendedForYou;
      badges.append(badge);
    }
    const title = document.createElement('h3');
    title.textContent = plan.name;
    const description = document.createElement('p');
    description.className = 'pricing-description';
    description.textContent = plan.description;
    const price = document.createElement('p');
    price.className = 'pricing-price';
    const isAnnual = selectedBillingPeriod === 'annual';
    const regularPrice = isAnnual ? plan.annualPrice : plan.price;
    price.append(document.createTextNode(`${regularPrice} €`));
    const cadence = document.createElement('span');
    cadence.textContent = isAnnual ? pageCopy.annual : pageCopy.monthly;
    price.append(cadence);
    const taxNote = document.createElement('span');
    taxNote.className = 'pricing-tax-note';
    taxNote.textContent = pageCopy.vatIncluded;
    const priceNote = document.createElement('p');
    priceNote.className = 'pricing-account-note';
    priceNote.textContent = plan.id === 'enterprise' ? pageCopy.enterpriseAccountNote : pageCopy.pricePerAccount;
    const features = document.createElement('ul');
    features.className = 'pricing-features';
    plan.features.forEach(feature => {
      const item = document.createElement('li');
      if (feature.comingSoon) {
        item.classList.add('is-coming-soon');
      }
      item.append(makeIcon(feature.comingSoon ? 'clock-3' : 'check'));
      item.append(document.createTextNode(feature.label));
      if (feature.comingSoon) {
        const status = document.createElement('small');
        status.className = 'coming-soon-label';
        status.textContent = pageCopy.comingSoon;
        item.append(status);
      }
      features.append(item);
    });
    const choose = document.createElement('a');
    choose.className = plan.id === recommendedPlanId || (!recommendedPlanId && plan.id === 'pro')
      ? 'button button-primary'
      : 'button button-secondary';
    choose.href = dashboardUrl;
    choose.dataset.planId = plan.id;
    choose.setAttribute('aria-label', `${pageCopy.choosePlan}: ${plan.name}`);
    choose.append(document.createTextNode(pageCopy.choosePlan), makeIcon('arrow-right'));
    const trial = document.createElement('p');
    trial.className = 'pricing-trial-note';
    trial.textContent = presentationCopy[activeLocale].trial;
    card.append(badges, title, description, price, taxNote, priceNote, choose, trial, features);
    return card;
  }));
}

function renderComparison(pageCopy) {
  const container = document.querySelector('#comparison-table');
  if (!container) return;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', pageCopy.comparisonRegionLabel);

  const table = document.createElement('table');
  table.className = 'comparison-table';
  const head = document.createElement('thead');
  const headingRow = document.createElement('tr');
  const featureHeading = document.createElement('th');
  featureHeading.scope = 'col';
  featureHeading.textContent = pageCopy.comparisonFeature;
  headingRow.append(featureHeading);
  pageCopy.plans.forEach(plan => {
    const heading = document.createElement('th');
    heading.scope = 'col';
    heading.textContent = plan.name;
    headingRow.append(heading);
  });
  head.append(headingRow);
  table.append(head);

  pageCopy.comparisonGroups.forEach(group => {
    const body = document.createElement('tbody');
    const groupRow = document.createElement('tr');
    groupRow.className = 'comparison-group';
    const groupHeading = document.createElement('th');
    groupHeading.scope = 'rowgroup';
    groupHeading.colSpan = pageCopy.plans.length + 1;
    groupHeading.textContent = group.title;
    groupRow.append(groupHeading);
    body.append(groupRow);

    group.rows.forEach(row => {
      const tableRow = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = row.label;
      tableRow.append(label);
      row.values.forEach(value => {
        const cell = document.createElement('td');
        if (value === true) {
          cell.append(makeIcon('check'));
          cell.setAttribute('aria-label', pageCopy.included);
        } else if (value === false) {
          cell.textContent = '—';
          cell.setAttribute('aria-label', pageCopy.notIncluded);
        } else if (value === 'coming-soon') {
          cell.classList.add('comparison-coming-soon');
          cell.append(makeIcon('clock-3'));
          const status = document.createElement('span');
          status.className = 'coming-soon-label';
          status.textContent = pageCopy.comingSoon;
          cell.append(status);
        } else {
          cell.textContent = value;
        }
        tableRow.append(cell);
      });
      body.append(tableRow);
    });
    table.append(body);
  });

  container.replaceChildren(table);
}

function setUpBillingToggle(pageCopy) {
  document.querySelector('.billing-toggle')?.setAttribute('aria-label', pageCopy.billingPeriodLabel);
  document.querySelectorAll('[data-billing-period]').forEach(button => {
    button.addEventListener('click', () => {
      selectedBillingPeriod = button.dataset.billingPeriod;
      document.querySelectorAll('[data-billing-period]').forEach(option => {
        const active = option === button;
        option.classList.toggle('is-active', active);
        option.setAttribute('aria-pressed', String(active));
      });
      renderPricing(pageCopy, selectedRecommendedPlan);
      const recommendationPlan = pageCopy.plans.find(plan => plan.id === selectedRecommendedPlan);
      const recommendationPrice = document.querySelector('.result-price');
      if (recommendationPlan && recommendationPrice) {
        const price = selectedBillingPeriod === 'annual' ? recommendationPlan.annualPrice : recommendationPlan.price;
        const cadence = selectedBillingPeriod === 'annual' ? pageCopy.annual : pageCopy.monthly;
        recommendationPrice.textContent = `${price} €${cadence}`;
      }
      window.lucide?.createIcons();
    });
  });
}

function renderHeroOrbit(items) {
  const orbit = document.querySelector('#hero-orbit');
  if (!orbit) return;

  orbit.replaceChildren(...items.map((item, index) => {
    const feature = document.createElement('div');
    feature.className = 'hero-orbit-feature';
    feature.dataset.featureId = item.id;
    const angle = (index / items.length) * Math.PI * 2 - Math.PI / 2;
    feature.style.left = `${50 + Math.cos(angle) * 47}%`;
    feature.style.top = `${50 + Math.sin(angle) * 47}%`;

    const content = document.createElement('span');
    content.className = 'hero-orbit-content';

    const icon = document.createElement('span');
    icon.className = 'hero-orbit-icon';
    icon.append(makeIcon(item.icon));

    const label = document.createElement('span');
    label.className = 'hero-orbit-label';
    label.textContent = item.title;

    content.append(icon, label);
    feature.append(content);
    return feature;
  }));
}

function guideUrl(category) {
  return '/guide/?category=' + encodeURIComponent(category) + '&lang=' + activeLocale;
}

function renderGuides(items, pageCopy) {
  const grid = document.querySelector('#guide-grid');
  if (!grid) return;

  grid.replaceChildren(...items.map((item, index) => {
    const detail = document.createElement('details');
    detail.className = 'guide-card';
    detail.dataset.featureId = item.id;
    detail.id = 'guide-' + item.id;
    detail.tabIndex = -1;

    const summary = document.createElement('summary');
    const number = document.createElement('span');
    number.className = 'guide-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const icon = document.createElement('span');
    icon.className = 'guide-icon';
    icon.append(makeIcon(item.icon));
    const text = document.createElement('span');
    text.className = 'guide-summary-copy';
    const title = document.createElement('strong');
    title.textContent = item.title;
    const cue = document.createElement('small');
    cue.textContent = pageCopy.guideExpand;
    text.append(title, cue);
    summary.append(number, icon, text, makeIcon('chevron-down'));

    const body = document.createElement('div');
    body.className = 'guide-body';
    const description = document.createElement('p');
    description.className = 'guide-description';
    description.textContent = item.longDescription;
    body.append(description);

    const screenshot = document.createElement('figure');
    screenshot.className = 'guide-screenshot';
    if (item.id === 'event-messages' && item.videoUrl) {
      let videoUrl;
      try {
        const parsedUrl = new URL(item.videoUrl);
        if (parsedUrl.protocol !== 'https:' || !['www.youtube.com', 'www.youtube-nocookie.com'].includes(parsedUrl.hostname)) {
          throw new Error('Unsupported video host');
        }
        videoUrl = parsedUrl.href;
      } catch (error) {
        console.error('Vinbot guide video URL must use a supported HTTPS video host.', error);
      }
      if (videoUrl) {
        const frame = document.createElement('iframe');
        // Source is set only by addVideoConsent after an explicit click.
        frame.title = `${pageCopy.guideVideo}: ${item.title}`;
        frame.loading = 'lazy';
        frame.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        screenshot.classList.add('guide-video-frame');
        addVideoConsent(screenshot,frame,videoUrl);
      }
    } else {
      screenshot.append(screenshotButton(item.image, item.title, pageCopy));
    }
    body.append(screenshot);

    if (item.points.length) {
      const heading = document.createElement('h4');
      heading.className = 'guide-subheading';
      heading.textContent = pageCopy.guideSteps;
      const list = document.createElement('ol');
      list.className = 'guide-points';
      item.points.forEach((point, stepIndex) => {
        const listItem = document.createElement('li');
        listItem.textContent = point;
        const stepScreenshot = item.stepScreenshots[stepIndex];
        if (stepScreenshot?.src && stepScreenshot?.alt) {
          listItem.append(screenshotButton(stepScreenshot.src, stepScreenshot.alt, pageCopy));
        }
        list.append(listItem);
      });
      body.append(heading, list);
    }

    if (item.closing) {
      const tip = document.createElement('aside');
      tip.className = 'guide-tip';
      const heading = document.createElement('strong');
      heading.textContent = pageCopy.guideTip;
      tip.append(heading, document.createTextNode(item.closing));
      body.append(tip);
    }

    if (item.id !== 'event-messages') body.append(createGuideVideo(item, pageCopy));

    const link = document.createElement('a');
    link.className = 'guide-link';
    link.href = guideUrl(item.article || item.category);
    link.append(document.createTextNode(pageCopy.guideWritten + ' '), makeIcon('arrow-up-right'));
    body.append(link);

    detail.append(summary, body);
    return detail;
  }));
}

function addVideoConsent(container,frame,url) {
  const d=({es:['Cargar vídeo externo','Al cargarlo, YouTube o Vimeo recibirá datos de conexión y podrá usar cookies.','Retirar permiso y ocultar vídeo'],ca:['Carrega el vídeo extern','En carregar-lo, YouTube o Vimeo rebrà dades de connexió i podrà utilitzar galetes.','Retira el permís i amaga el vídeo'],en:['Load external video','Loading this sends connection data to YouTube or Vimeo, which may use cookies.','Withdraw permission and hide video'],fr:['Charger la vidéo externe','Le chargement transmet des données de connexion à YouTube ou Vimeo, qui peuvent utiliser des cookies.','Retirer l’autorisation et masquer la vidéo']})[activeLocale];
  const button=document.createElement('button');button.type='button';button.className='video-consent';button.textContent=d[0];
  const note=document.createElement('p');note.className='video-privacy-notice';note.textContent=d[1];
  let loaded=false;
  const unload=()=>{frame.removeAttribute('src');frame.remove();loaded=false;button.textContent=d[0];note.hidden=false;};
  button.addEventListener('click',()=>{if(loaded){unload();return;}frame.src=url.replace('www.youtube.com/embed/','www.youtube-nocookie.com/embed/');container.insertBefore(frame,button);loaded=true;button.textContent=d[2];note.hidden=true;});
  document.addEventListener('vinbot:withdraw-media',unload);
  container.append(note,button);
}
function createGuideVideo(item, pageCopy) {
  const section = document.createElement('section');
  section.className = 'guide-video-slot';
  section.setAttribute('aria-label', `${pageCopy.guideVideo}: ${item.title}`);
  const heading = document.createElement('h4');
  heading.textContent = pageCopy.guideVideo;
  section.append(heading);

  if (item.videoUrl) {
    let videoUrl;
    try {
      const parsedUrl = new URL(item.videoUrl);
      if (parsedUrl.protocol !== 'https:' || !['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com'].includes(parsedUrl.hostname)) {
        throw new Error('Unsupported video host');
      }
      videoUrl = parsedUrl.href;
    } catch (error) {
      console.error('Vinbot guide video URL must use a supported HTTPS video host.', error);
    }
    if (!videoUrl) {
      const placeholder = document.createElement('p');
      placeholder.textContent = pageCopy.videoUpcoming;
      section.append(placeholder);
      return section;
    }
    const frame = document.createElement('iframe');
    // Source is set only by addVideoConsent after an explicit click.
    frame.title = `${pageCopy.guideVideo}: ${item.title}`;
    frame.loading = 'lazy';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    addVideoConsent(section,frame,videoUrl);
  } else {
    const placeholder = document.createElement('p');
    placeholder.textContent = pageCopy.videoUpcoming;
    section.append(placeholder);
  }
  return section;
}

function renderFaq(pageCopy) {
  const list = document.querySelector('#faq-list');
  if (!list) return;
  list.replaceChildren(...pageCopy.faqs.map(([question, answer]) => {
    const item = document.createElement('details');
    item.className = 'faq-item';
    const summary = document.createElement('summary');
    summary.append(document.createTextNode(question), makeIcon('plus'));
    const body = document.createElement('p');
    body.textContent = answer;
    item.append(summary, body);
    return item;
  }));
}

function recommendPlan(answers) {
  if (answers.accounts === 'yes') return 'enterprise';
  if (answers.volume === 'starter' && answers.automation === 'basic') return 'basic';
  return 'pro';
}

function setUpPlanner(pageCopy) {
  const form = document.querySelector('#planner-form');
  const result = document.querySelector('#planner-result');
  if (!form || !result) return;
  const answers = {};
  const questions = [...form.querySelectorAll('.planner-question')];

  function showRecommendation() {
    if (questions.some(question => !answers[question.dataset.question])) return;
    const planId = recommendPlan(answers);
    const plan = pageCopy.plans.find(item => item.id === planId);
    const recommendation = pageCopy.recommendation[planId];
    if (!plan || !recommendation) {
      console.error('Vinbot could not find the selected subscription plan.');
      return;
    }

    const reason = recommendation.why;
    if (typeof reason !== 'string' || !reason) {
      console.error('Vinbot could not explain the selected subscription plan.');
      return;
    }

    result.replaceChildren();
    const icon = document.createElement('span');
    icon.className = 'result-icon';
    icon.append(makeIcon(planId === 'basic' ? 'sparkles' : planId === 'pro' ? 'rocket' : 'layers-3'));
    const label = document.createElement('p');
    label.className = 'result-label';
    label.textContent = pageCopy.resultPlanLabel;
    const title = document.createElement('h3');
    title.textContent = `Plan ${plan.name}`;
    const price = document.createElement('p');
    price.className = 'result-price';
    price.textContent = `${(selectedBillingPeriod === 'annual' ? plan.annualPrice : plan.price)} €${selectedBillingPeriod === 'annual' ? pageCopy.annual : pageCopy.monthly}`;
    const description = document.createElement('p');
    description.className = 'result-why';
    const explanation = [reason];
    if (planId === 'basic' && answers.volume !== 'starter') {
      const selectedVolume = questions.find(question => question.dataset.question === 'volume')
        .querySelector('.choice.is-selected').textContent;
      explanation.push(pageCopy.basicVolumeNote.replace('{volume}', selectedVolume));
    }
    if (planId === 'basic' && answers.automation === 'sales') {
      explanation.push(pageCopy.basicAutomationNote);
    }
    description.textContent = explanation.join(' ');
    const features = document.createElement('ul');
    features.className = 'result-features';
    plan.features.filter(feature => !feature.comingSoon).slice(0, 3).forEach(feature => {
      const item = document.createElement('li');
      item.append(makeIcon('check'), document.createTextNode(feature.label));
      features.append(item);
    });
    const link = document.createElement('a');
    link.className = 'result-link';
    link.href = dashboardUrl;
    link.dataset.planId = plan.id;
    link.setAttribute('aria-label', `${pageCopy.choosePlan} ${plan.name}`);
    link.append(document.createTextNode(pageCopy.choosePlan + ' '), makeIcon('arrow-right'));
    result.append(icon, label, title, price, description, features, link);

    renderPricing(pageCopy, planId);
    window.lucide?.createIcons();
  }

  questions.forEach(question => {
    const key = question.dataset.question;
    question.querySelectorAll('.choice').forEach(choice => {
      choice.addEventListener('click', () => {
        answers[key] = choice.dataset.value;
        question.querySelectorAll('.choice').forEach(button => {
          const selected = button === choice;
          button.classList.toggle('is-selected', selected);
          button.setAttribute('aria-pressed', String(selected));
        });
        showRecommendation();
      });
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const unanswered = questions.find(question => !answers[question.dataset.question]);
    if (unanswered) {
      unanswered.querySelector('.choice')?.focus();
      return;
    }
    showRecommendation();
    const planId = recommendPlan(answers);
    document.querySelector(`[data-plan-id="${planId}"].pricing-card`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    });
  });
}

function setUpScreenshotDialog() {
  const dialog = document.querySelector('#screenshot-dialog');
  const image = dialog?.querySelector('img');
  if (!dialog || !image) return;
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-screenshot]');
    if (!trigger) return;
    const source = trigger.querySelector('img');
    if (!source) return;
    image.src = source.src;
    image.alt = source.alt;
    dialog.showModal();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function setUpMenu(pageCopy) {
  const toggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#main-navigation');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? pageCopy.menuClose : pageCopy.menuOpen);
    nav.classList.toggle('is-open', open);
    toggle.replaceChildren(makeIcon(open ? 'x' : 'menu'));
    window.lucide?.createIcons();
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', pageCopy.menuOpen);
    toggle.replaceChildren(makeIcon('menu'));
    window.lucide?.createIcons();
  }));
}

async function loadLanding() {
  const pageCopy = copy[activeLocale];
  applyCopy(pageCopy);
  renderProductFeatures();
  setUpPresentation();
  renderLanguageSwitchers(pageCopy);
  setUpMenu(pageCopy);
  setUpPlanner(pageCopy);
  setUpBillingToggle(pageCopy);
  renderPricing(pageCopy);
  renderComparison(pageCopy);
  setUpScreenshotDialog();
  renderFaq(pageCopy);

  try {
    const path = activeLocale === 'es' ? '/content/landing.json' : '/locales/' + activeLocale + '.json';
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Could not load content');
    const landing = await response.json();
    const items = normaliseItems(landing);
    renderGuides(items, pageCopy);
    renderHeroOrbit(items);
  } catch (error) {
    console.error('Vinbot content could not be loaded.', error);
    const fallbackItems = featureProfiles.map(profile => ({ ...profile, title: profile.id, description: '', longDescription: '', points: [] }));
    renderGuides(fallbackItems, pageCopy);
    renderHeroOrbit(fallbackItems);
  }

  try {
    window.localStorage.setItem('vinbot-locale', activeLocale);
  } catch {}
  window.lucide?.createIcons();
}

loadLanding();
