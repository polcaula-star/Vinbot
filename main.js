const dashboardUrl = 'https://start.vinbot.app/';
const supportedLocales = ['es', 'ca', 'en', 'fr', 'de', 'it', 'pt'];
const localeNames = { es: 'Español', ca: 'Català', en: 'English', fr: 'Français', de: 'Deutsch', it: 'Italiano', pt: 'Português' };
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
const guideLocale=['de','it','pt'].includes(activeLocale)?'en':activeLocale;
let selectedBillingPeriod = 'monthly';
let selectedRecommendedPlan = null;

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
    enterpriseAccountNote: "5 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes.",
    comingSoon: 'Próximamente',
    comparisonTitle: 'Compara todas las funcionalidades',
    comparisonRegionLabel: 'Tabla comparativa de planes',
    comparisonFeature: 'Funcionalidad',
    included: 'Incluida',
    notIncluded: 'No incluida',
    vatIncluded: 'IVA incluido',
    comparisonAccountLabel: "5 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes.",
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
              "2",
              "5"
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
    guidesDescription: 'Consulta todas las guías publicadas, agrupadas por función.',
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
            "label": "Cuentas incluidas: 5"
          },
          {
            "label": "5 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."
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
    recommendation: {"basic":{"why":"Lo esencial para automatizar tu tienda."},"pro":{"why":"IA, ofertas automáticas y analíticas para gestionar tus ventas."},"enterprise":{"why":"5 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."}},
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
        "Básico: 150 anuncios, 30 con IA/mes. Pro: anuncios ilimitados, IA para compradores y analíticas. 5 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."
      ],
      [
        "¿Qué plan permite gestionar varias cuentas?",
        "5 cuentas de Vinted incluidas. Cada cuenta extra: 19,99 €/mes."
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
    enterpriseAccountNote: "5 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes.",
    comingSoon: 'Pròximament',
    comparisonTitle: 'Compara totes les funcionalitats',
    comparisonRegionLabel: 'Taula comparativa de plans',
    comparisonFeature: 'Funcionalitat',
    included: 'Inclosa',
    notIncluded: 'No inclosa',
    vatIncluded: 'IVA inclòs',
    comparisonAccountLabel: "5 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes.",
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
              "2",
              "5"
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
    guidesDescription: 'Consulta totes les guies publicades, agrupades per funció.',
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
            "label": "Comptes inclosos: 5"
          },
          {
            "label": "5 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."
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
    recommendation: {"basic":{"why":"L’essencial per automatitzar la teva botiga."},"pro":{"why":"IA, ofertes automàtiques i analítiques per gestionar les vendes."},"enterprise":{"why":"5 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."}},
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
        "Bàsic: 150 anuncis, 30 amb IA/mes. Pro: anuncis il·limitats, IA per a compradors i analítiques. 5 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."
      ],
      [
        "Quin pla permet diversos comptes?",
        "5 comptes de Vinted inclosos. Cada compte extra: 19,99 €/mes."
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
    enterpriseAccountNote: "5 Vinted accounts included. Each extra account: €19.99/month.",
    comingSoon: 'Coming soon',
    comparisonTitle: 'Compare all features',
    comparisonRegionLabel: 'Plan comparison table',
    comparisonFeature: 'Feature',
    included: 'Included',
    notIncluded: 'Not included',
    vatIncluded: 'VAT included',
    comparisonAccountLabel: "5 Vinted accounts included. Each extra account: €19.99/month.",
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
              "2",
              "5"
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
    guidesDescription: 'Browse all published guides, grouped by feature.',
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
            "label": "Included accounts: 5"
          },
          {
            "label": "5 Vinted accounts included. Each extra account: €19.99/month."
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
    recommendation: {"basic":{"why":"The essentials to automate your shop."},"pro":{"why":"AI, automatic offers and analytics to manage your sales."},"enterprise":{"why":"5 Vinted accounts included. Each extra account: €19.99/month."}},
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
        "Basic: 150 listings, 30 AI listings/month. Pro: unlimited listings, buyer AI and analytics. 5 Vinted accounts included. Each extra account: €19.99/month."
      ],
      [
        "Which plan supports multiple accounts?",
        "5 Vinted accounts included. Each extra account: €19.99/month."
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
    enterpriseAccountNote: "5 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois.",
    comingSoon: 'Prochainement',
    comparisonTitle: 'Comparer toutes les fonctionnalités',
    comparisonRegionLabel: 'Tableau comparatif des formules',
    comparisonFeature: 'Fonctionnalité',
    included: 'Incluse',
    notIncluded: 'Non incluse',
    vatIncluded: 'TVA incluse',
    comparisonAccountLabel: "5 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois.",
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
              "2",
              "5"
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
    guidesDescription: 'Parcourez tous les guides publiés, classés par fonctionnalité.',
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
            "label": "Comptes inclus: 5"
          },
          {
            "label": "5 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."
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
    recommendation: {"basic":{"why":"L’essentiel pour automatiser votre boutique."},"pro":{"why":"IA, offres automatiques et analyses pour piloter vos ventes."},"enterprise":{"why":"5 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."}},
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
        "Basique : 150 annonces, 30 avec IA/mois. Pro : annonces illimitées, IA acheteurs et analyses. 5 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."
      ],
      [
        "Quelle formule permet plusieurs comptes ?",
        "5 comptes Vinted inclus. Chaque compte supplémentaire : 19,99 €/mois."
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
            "description": "Cinco cuentas incluidas y una bandeja unificada en Enterprise.",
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
            "description": "Cinc comptes inclosos i una safata unificada a Enterprise.",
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
            "description": "Five accounts included and a unified inbox with Enterprise.",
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
            "description": "Cinq comptes inclus et boîte de réception unifiée avec Enterprise.",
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
const featureGuideIds=[["bot-negociador","ia-respuestas","ofertas-favoritos","seguimiento-chats","atencion-posventa"],["anuncios-ia","republicacion-automatica","republicacion-horas-punta","publicar-borradores","inventario","lotes-rentabilidad","fotos-nube"],["bandeja-chats","calendario-envios","avisos-personalizados"],["analiticas-objetivos","contabilidad","seguidores","asistente-integrado","multicuenta","mover-anuncios","satisfaccion-compradores"],["modo-privado","acceso-movil"]];
const growthCopy={"es":{"all":"Todas","filter":"Filtrar funcionalidades","title":"¿Cuánto tiempo podrías recuperar?","intro":"Estima las horas que podrías liberar de tareas repetitivas según tu propia operativa.","hours":"Horas que dedicas a tareas repetitivas por semana","share":"Porcentaje de ese trabajo que podrías ahorrar","year":"Horas recuperadas al año","week":"Horas por semana","month":"Horas por mes","estimate":"Simulación basada en tus hipótesis: 52 semanas al año. No mide ni garantiza el ahorro real de Vinbot.","trial":"Prueba Vinbot 7 días gratis","note":"Sin tarjeta · 0 € hoy","contact":"¿Tienes dudas antes de empezar?","contactAction":"Habla con nuestro equipo","play":"Reproducir presentación","unavailable":"Vídeo no disponible en este idioma"},"ca":{"all":"Totes","filter":"Filtra funcionalitats","title":"Quant de temps podries recuperar?","intro":"Estima les hores que podries alliberar de tasques repetitives segons la teva operativa.","hours":"Hores que dediques a tasques repetitives per setmana","share":"Percentatge d’aquesta feina que podries estalviar","year":"Hores recuperades l’any","week":"Hores per setmana","month":"Hores per mes","estimate":"Simulació basada en les teves hipòtesis: 52 setmanes l’any. No mesura ni garanteix l’estalvi real de Vinbot.","trial":"Prova Vinbot 7 dies gratis","note":"Sense targeta · 0 € avui","contact":"Tens dubtes abans de començar?","contactAction":"Parla amb el nostre equip","play":"Reprodueix la presentació","unavailable":"Vídeo no disponible en aquest idioma"},"en":{"all":"All","filter":"Filter features","title":"How much time could you get back?","intro":"Estimate the time you could free up from repetitive work using your own assumptions.","hours":"Hours spent on repetitive tasks each week","share":"Share of that work you could save","year":"Hours saved per year","week":"Hours per week","month":"Hours per month","estimate":"Illustrative calculation based on your assumptions: 52 weeks per year. It does not measure or guarantee actual Vinbot savings.","trial":"Try Vinbot free for 7 days","note":"No card · €0 today","contact":"Questions before getting started?","contactAction":"Talk to our team","play":"Play introduction","unavailable":"Video unavailable in this language"},"fr":{"all":"Toutes","filter":"Filtrer les fonctionnalités","title":"Combien de temps pourriez-vous récupérer ?","intro":"Estimez le temps libéré des tâches répétitives selon vos propres hypothèses.","hours":"Heures consacrées aux tâches répétitives par semaine","share":"Part de ce travail que vous pourriez économiser","year":"Heures récupérées par an","week":"Heures par semaine","month":"Heures par mois","estimate":"Simulation selon vos hypothèses : 52 semaines par an. Elle ne mesure ni ne garantit les gains réels de Vinbot.","trial":"Essayez Vinbot gratuitement pendant 7 jours","note":"Sans carte · 0 € aujourd’hui","contact":"Des questions avant de commencer ?","contactAction":"Contactez notre équipe","play":"Lire la présentation","unavailable":"Vidéo indisponible dans cette langue"},"de":{"all":"Alle","filter":"Funktionen filtern","title":"Wie viel Zeit könntest du zurückgewinnen?","intro":"Schätze anhand deiner eigenen Annahmen die Zeit, die du bei wiederkehrenden Aufgaben einsparen könntest.","hours":"Stunden für wiederkehrende Aufgaben pro Woche","share":"Anteil der Arbeit, den du einsparen könntest","year":"Eingesparte Stunden pro Jahr","week":"Stunden pro Woche","month":"Stunden pro Monat","estimate":"Beispielrechnung mit deinen Annahmen: 52 Wochen pro Jahr. Keine Messung oder Garantie tatsächlicher Vinbot-Einsparungen.","trial":"Vinbot 7 Tage kostenlos testen","note":"Ohne Karte · Heute 0 €","contact":"Fragen vor dem Start?","contactAction":"Kontaktiere unser Team","play":"Einführung abspielen","unavailable":"Video in dieser Sprache nicht verfügbar"},"it":{"all":"Tutte","filter":"Filtra funzionalità","title":"Quanto tempo potresti recuperare?","intro":"Stima il tempo che potresti liberare dalle attività ripetitive secondo le tue ipotesi.","hours":"Ore dedicate alle attività ripetitive alla settimana","share":"Percentuale di lavoro che potresti risparmiare","year":"Ore recuperate all’anno","week":"Ore alla settimana","month":"Ore al mese","estimate":"Simulazione basata sulle tue ipotesi: 52 settimane all’anno. Non misura né garantisce il risparmio reale di Vinbot.","trial":"Prova Vinbot gratis per 7 giorni","note":"Senza carta · 0 € oggi","contact":"Hai domande prima di iniziare?","contactAction":"Parla con il nostro team","play":"Riproduci la presentazione","unavailable":"Video non disponibile in questa lingua"},"pt":{"all":"Todas","filter":"Filtrar funcionalidades","title":"Quanto tempo poderias recuperar?","intro":"Estima o tempo que poderias libertar de tarefas repetitivas segundo as tuas hipóteses.","hours":"Horas dedicadas a tarefas repetitivas por semana","share":"Percentagem de trabalho que poderias poupar","year":"Horas recuperadas por ano","week":"Horas por semana","month":"Horas por mês","estimate":"Simulação baseada nas tuas hipóteses: 52 semanas por ano. Não mede nem garante a poupança real da Vinbot.","trial":"Experimenta a Vinbot grátis durante 7 dias","note":"Sem cartão · 0 € hoje","contact":"Tens dúvidas antes de começar?","contactAction":"Fala com a nossa equipa","play":"Reproduzir apresentação","unavailable":"Vídeo indisponível neste idioma"}};
function renderProductFeatures(){
 const root=document.querySelector('#product-groups'),filters=document.querySelector('#feature-filters');if(!root)return;
 const groups=productContent[activeLocale].groups,t=growthCopy[activeLocale];root.classList.add('storefront-feature-grid');
 const cards=groups.flatMap((group,gi)=>group.items.map((item,ii)=>{const a=document.createElement('a');a.className='storefront-feature';a.href=guideUrl(featureGuideIds[gi][ii]);a.dataset.group=String(gi);a.dataset.featureId=featureGuideIds[gi][ii];const icon=document.createElement('span');icon.className='storefront-feature-icon';icon.append(makeIcon(item.icon));const title=document.createElement('h3');title.textContent=item.title;const arrow=makeIcon('arrow-right');arrow.classList.add('storefront-feature-arrow');a.append(icon,title,arrow);return a;}));
 root.replaceChildren(...cards);if(!filters)return;
 filters.setAttribute('aria-label',t.filter);
 const choices=[{id:'all',title:t.all},...groups.map((g,i)=>({id:String(i),title:g.title}))];
 const buttons=choices.map(item=>{const b=document.createElement('button');b.type='button';b.textContent=item.title;b.dataset.groupFilter=item.id;b.setAttribute('aria-pressed',String(item.id==='all'));b.addEventListener('click',()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(card=>card.hidden=item.id!=='all'&&card.dataset.group!==item.id);});return b;});
 filters.replaceChildren(...buttons);
}
function initTimeEstimator(){
 const t=growthCopy[activeLocale];document.querySelectorAll('[data-growth]').forEach(e=>{e.textContent=t[e.dataset.growth]||e.textContent;});
 const root=document.querySelector('#ahorro-tiempo');if(!root)return;
 const h=root.querySelector('#time-hours'),s=root.querySelector('#time-share'),fmt=new Intl.NumberFormat(activeLocale,{maximumFractionDigits:1});
 const draw=()=>{const hours=Number(h.value),share=Number(s.value),weekly=hours*share/100,annual=weekly*52;for(const [id,value] of Object.entries({'time-hours-value':fmt.format(hours)+' h','time-share-value':fmt.format(share)+' %','time-year':fmt.format(annual)+' h','time-week':fmt.format(weekly)+' h','time-month':fmt.format(annual/12)+' h'}))root.querySelector('#'+id).textContent=value;};
 h.addEventListener('input',draw);s.addEventListener('input',draw);draw();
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
  const section=document.querySelector('#presentacion');if(!section)return;
  const d=presentationCopy[activeLocale],video=section.querySelector('video'),preview=section.querySelector('.hero-demo-preview'),placeholder=section.querySelector('.hero-video-placeholder'),image=section.querySelector('#presentation-image');
  const translations={
    es:{alt:'Vinbot: tu centro de operaciones para vender en Vinted',missing:'El vídeo en castellano todavía no está disponible.'},
    ca:{alt:'Vinbot: el teu centre d’operacions per vendre a Vinted',missing:'El vídeo en català encara no està disponible.'},
    en:{alt:'Vinbot: your operations hub for selling on Vinted',missing:'The English video is not yet available.'},
    fr:{alt:'Vinbot : votre centre d’opérations pour vendre sur Vinted',missing:'La vidéo en français n’est pas encore disponible.'}
  };
  const t=translations[activeLocale]||{alt:extraLocales[activeLocale].video,missing:extraLocales[activeLocale].missing};
  for(const [id,value] of Object.entries({'presentation-kicker':d.kicker,'presentation-title':d.title,'presentation-image-caption':d.caption,'presentation-placeholder-title':d.placeholder,'presentation-placeholder-note':d.pending,'presentation-benefits':d.benefits})){const el=document.getElementById(id);if(el)el.textContent=value;}
  section.querySelector('.presentation-description').textContent=d.description;
  const explore=section.querySelector('#presentation-explore');explore.replaceChildren(document.createTextNode(d.explore+' '),makeIcon('arrow-down-right'));
  const note=document.createElement('p');note.className='storefront-video-note';note.hidden=true;note.setAttribute('role','status');section.append(note);
  placeholder.hidden=true;image.alt=t.alt;
  const caption=document.getElementById('presentation-image-caption');if(caption)caption.hidden=true;
  const localUrl=source=>{if(typeof source!=='string'||!source.trim())return null;const u=new URL(source,location.origin);return u.origin===location.origin?u.href:null;};
  const mediaExists=async(source,mime)=>{try{const url=localUrl(source);if(!url)return null;const r=await fetch(url,{method:'HEAD',cache:'no-cache'});return r.ok&&(r.headers.get('content-type')||'').toLowerCase().startsWith(mime)?url:null;}catch{return null;}};
  const videoLink=document.querySelector('.hero-actions [data-conversion="video"]');
  const showPreview=()=>{video.hidden=true;preview.hidden=false;note.textContent=t.missing;note.hidden=false;if(videoLink){videoLink.href='#funcionalidades';videoLink.textContent=d.explore;}};
  video.addEventListener('error',showPreview);
  const conventionalPoster='/assets/vinbot/presentation/poster-'+activeLocale+'.webp';
  try {
    let entry={src:'/assets/vinbot/presentation/vinbot-'+activeLocale+'.mp4',poster:conventionalPoster,captions:''};
    const config=await fetch('/content/presentation.json',{cache:'no-cache'});
    if(config.ok){const data=await config.json();entry={...entry,...data.videos?.[activeLocale]};}
    const [poster,source]=await Promise.all([mediaExists(entry.poster||conventionalPoster,'image/'),mediaExists(entry.src,'video/')]);
    if(poster){image.src=poster;video.poster=poster;}else{video.poster=image.src;}
    if(!source){showPreview();return;}
    video.src=source;
    if(entry.captions&&localUrl(entry.captions)){const track=document.createElement('track');track.kind='captions';track.src=localUrl(entry.captions);track.srclang=activeLocale;track.label=localeNames[activeLocale];video.append(track);}
    preview.hidden=true;video.hidden=false;note.hidden=true;
    const playButton=document.createElement('button');playButton.type='button';playButton.className='hero-video-play';playButton.setAttribute('aria-label',growthCopy[activeLocale].play);playButton.append(makeIcon('play'));video.after(playButton);window.lucide?.createIcons();playButton.addEventListener('click',()=>{video.play().catch(()=>{playButton.hidden=true;});});video.addEventListener('play',()=>{playButton.hidden=true;});video.addEventListener('error',()=>{playButton.hidden=true;});
  }catch(e){showPreview();console.warn('Vinbot presentation unavailable.',e);}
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

const conversionCopy={"es":{"annual":"Ingresos estimados en 12 meses","month":"Equivalente mensual","preset":"Ejemplos rápidos","calcLink":"Calcula cuánto podrías ganar","trial":"Empieza tus 7 días gratis","note":"Sin tarjeta · 0 € hoy","save":"Ahorras {saving} al año","equiv":"Equivale a {monthly}/mes","billing":"Facturación anual en un único pago","video":"Ver vídeo de presentación"},"ca":{"annual":"Ingressos estimats en 12 mesos","month":"Equivalent mensual","preset":"Exemples ràpids","calcLink":"Calcula quant podries guanyar","trial":"Comença els 7 dies gratuïts","note":"Sense targeta · 0 € avui","save":"Estalvies {saving} l’any","equiv":"Equival a {monthly}/mes","billing":"Facturació anual en un únic pagament","video":"Veure el vídeo de presentació"},"en":{"annual":"Estimated earnings over 12 months","month":"Monthly equivalent","preset":"Quick examples","calcLink":"Calculate your potential earnings","trial":"Start your 7-day free trial","note":"No card · €0 today","save":"Save {saving} a year","equiv":"Equivalent to {monthly}/month","billing":"Billed annually in one payment","video":"Watch the introduction"},"fr":{"annual":"Revenus estimés sur 12 mois","month":"Équivalent mensuel","preset":"Exemples rapides","calcLink":"Estimez vos revenus","trial":"Commencez vos 7 jours gratuits","note":"Sans carte · 0 € aujourd’hui","save":"Économisez {saving} par an","equiv":"Soit {monthly}/mois","billing":"Facturation annuelle en un seul paiement","video":"Voir la vidéo de présentation"},"de":{"annual":"Geschätzte Einnahmen über 12 Monate","month":"Monatlicher Gegenwert","preset":"Schnellbeispiele","calcLink":"Berechne deine möglichen Einnahmen","trial":"7 Tage kostenlos testen","note":"Ohne Karte · Heute 0 €","save":"Spare {saving} pro Jahr","equiv":"Entspricht {monthly}/Monat","billing":"Jährliche Abrechnung in einer Zahlung","video":"Einführungsvideo ansehen"},"it":{"annual":"Guadagni stimati in 12 mesi","month":"Equivalente mensile","preset":"Esempi rapidi","calcLink":"Calcola i tuoi possibili guadagni","trial":"Inizia i 7 giorni gratuiti","note":"Senza carta · 0 € oggi","save":"Risparmi {saving} all’anno","equiv":"Equivale a {monthly}/mese","billing":"Fatturazione annuale in un unico pagamento","video":"Guarda il video di presentazione"},"pt":{"annual":"Rendimentos estimados em 12 meses","month":"Equivalente mensal","preset":"Exemplos rápidos","calcLink":"Calcula quanto poderias ganhar","trial":"Começa os 7 dias grátis","note":"Sem cartão · 0 € hoje","save":"Poupa {saving} por ano","equiv":"Equivale a {monthly}/mês","billing":"Faturação anual num único pagamento","video":"Ver o vídeo de apresentação"}};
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
    if (plan.id === 'pro' && !recommendedPlanId) {
      const badge = document.createElement('p');
      badge.className = 'pricing-badge pricing-badge--popular';
      badge.textContent = ({es:'Automatización avanzada',ca:'Automatització avançada',en:'Advanced automation',fr:'Automatisation avancée',de:'Erweiterte Automatisierung',it:'Automazione avanzata',pt:'Automação avançada'})[activeLocale];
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
    priceNote.textContent = plan.id === 'enterprise' ? pageCopy.enterpriseAccountNote : plan.id === 'pro' ? ({es:'2 cuentas de Vinted incluidas.',ca:'2 comptes de Vinted inclosos.',en:'2 Vinted accounts included.',fr:'2 comptes Vinted inclus.',de:'2 Vinted-Konten enthalten.',it:'2 account Vinted inclusi.',pt:'2 contas Vinted incluídas.'}[activeLocale] || '2 Vinted accounts included.') : pageCopy.pricePerAccount;
    const features = document.createElement('ul');
    features.className = 'pricing-features';
    const highlights=plan.id==='basic'?[0,1,2,3,7,8]:plan.id==='pro'?[0,1,3,4,9,14,15,17,18]:[0,1,3,4,5,6,7];
    const primaryFeatures=plan.features.filter((_,index)=>highlights.includes(index));
    const remainingFeatures=plan.features.filter((_,index)=>!highlights.includes(index));
    const buildFeature=feature=>{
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
      return item;
    };
    primaryFeatures.forEach(feature=>features.append(buildFeature(feature)));
    const expanded=document.createElement('details');expanded.className='pricing-extra-features';
    if(remainingFeatures.length){const summary=document.createElement('summary');summary.textContent=polishCopy[activeLocale][0];const rest=document.createElement('ul');rest.className='pricing-features';remainingFeatures.forEach(feature=>rest.append(buildFeature(feature)));expanded.append(summary,rest);}
    const choose = document.createElement('a');
    choose.className = plan.id === recommendedPlanId || (!recommendedPlanId && plan.id === 'pro')
      ? 'button button-primary'
      : 'button button-secondary';
    choose.href = dashboardUrl;
    choose.dataset.planId = plan.id;
    choose.dataset.conversionSource = 'pricing';
    choose.dataset.billing = selectedBillingPeriod;
    if(campaignFocus)choose.dataset.campaignFocus=campaignFocus;
    choose.setAttribute('aria-label', `${pageCopy.choosePlan}: ${plan.name}`);
    choose.append(document.createTextNode(pageCopy.choosePlan), makeIcon('arrow-right'));
    const trial = document.createElement('p');
    trial.className = 'pricing-trial-note';
    trial.textContent = presentationCopy[activeLocale].trial;
    const annualDetails=document.createElement('div');annualDetails.className='pricing-annual-details';
    if(isAnnual){const parsePrice=s=>Number(String(s).replace(/[^0-9.,]/g,'').replace(/,(?=\d{2}$)/,'.'));const monthlyAmount=parsePrice(plan.price),annualAmount=parsePrice(plan.annualPrice);if(Number.isFinite(monthlyAmount)&&Number.isFinite(annualAmount)&&annualAmount>0){const t=conversionCopy[activeLocale];const fmt=new Intl.NumberFormat(activeLocale,{style:'currency',currency:'EUR'});const equivalent=document.createElement('p');equivalent.className='pricing-equivalent';equivalent.textContent=t.equiv.replace('{monthly}',fmt.format(annualAmount/12));const saving=document.createElement('p');saving.className='pricing-saving';saving.textContent=t.save.replace('{saving}',fmt.format(Math.max(0,monthlyAmount*12-annualAmount)));annualDetails.append(equivalent,saving);}}
    card.append(badges,title,description,price,taxNote,annualDetails,priceNote,choose,trial,features);if(remainingFeatures.length)card.append(expanded);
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
      if(selectedRecommendedPlan)drawPlanMatch(pageCopy,selectedRecommendedPlan);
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

function guideUrl(category) {
  return '/guide/?category=' + encodeURIComponent(category) + '&lang=' + guideLocale;
}

const guideDirectoryCopy = {
  es: { all: 'Explorar biblioteca de guías', error: 'No se pudieron cargar las guías.' },
  ca: { all: 'Explorar la biblioteca de guies', error: 'No s’han pogut carregar les guies.' },
  en: { all: 'Browse the guide library', error: 'The guides could not be loaded.' },
  fr: { all: 'Parcourir la bibliothèque de guides', error: 'Impossible de charger les guides.' },
};

function isCompleteGuideTranslation(article) {
  const translation = article.locales?.[guideLocale];
  return article.status === 'published'
    && typeof translation?.title === 'string' && translation.title.trim()
    && typeof translation?.summary === 'string' && translation.summary.trim()
    && typeof translation?.introduction === 'string' && translation.introduction.trim()
    && Array.isArray(translation.steps) && translation.steps.length > 0
    && translation.steps.every(step => typeof step.title === 'string' && step.title.trim()
      && typeof step.body === 'string' && step.body.trim());
}

function guideLibraryLink() {
  const link = document.createElement('a');
  link.className = 'guide-directory-library-link';
  link.href = '/guide/?lang=' + guideLocale;
  link.textContent = guideDirectoryCopy[activeLocale].all;
  return link;
}

function renderGuides(guide){const root=document.querySelector('#guide-grid');if(!root)return;const featured=['empezar-con-vinbot','bot-negociador','anuncios-ia'];const pictures=['/assets/vinbot/mascota/vinbot-guia-configuracio.webp','/assets/vinbot/mascota/vinbot-negociador.webp','/assets/vinbot/mascota/vinbot-inventari.webp'];const list=featured.map((id,i)=>{const a=guide.articles.find(x=>x.slug===id&&isCompleteGuideTranslation(x));if(!a)return null;const card=document.createElement('a');card.className='storefront-guide';card.href=guideUrl(a.slug);const pic=document.createElement('img');pic.src=pictures[i];pic.alt='';pic.loading='lazy';const title=document.createElement('h3');title.textContent=a.locales[guideLocale].title;const summary=document.createElement('p');summary.textContent=a.locales[guideLocale].summary;card.append(pic,title,summary,makeIcon('arrow-right'));return card;}).filter(Boolean);const all=document.createElement('a');all.className='storefront-guide-all';all.href='/guide/?lang='+guideLocale;all.textContent=storefrontLabels[activeLocale].all+' →';root.replaceChildren(...list,all);window.lucide?.createIcons();}

function renderGuideDirectoryError() {
  const root = document.querySelector('#guide-grid');
  if (!root) return;
  const error = document.createElement('p');
  error.className = 'guide-directory-error';
  error.textContent = guideDirectoryCopy[activeLocale].error;
  root.replaceChildren(error, guideLibraryLink());
}

function renderFaq(pageCopy) {
  const list = document.querySelector('#faq-list');
  if (!list) return;
  list.replaceChildren(...(window.VinbotHelpData?.faqs[activeLocale]||pageCopy.faqs).map(([question, answer]) => {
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

function setUpMenu(pageCopy) {
  const toggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#main-navigation');
  if (!toggle || !nav) return;
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? pageCopy.menuClose : pageCopy.menuOpen);
    nav.classList.toggle('is-open', open);
    toggle.replaceChildren(makeIcon(open ? 'x' : 'menu'));
    if (!open) {
      nav.querySelectorAll('.language-trigger').forEach(button => button.setAttribute('aria-expanded', 'false'));
      nav.querySelectorAll('.language-options').forEach(options => { options.hidden = true; });
    }
    window.lucide?.createIcons();
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1200 && nav.classList.contains('is-open')) setOpen(false);
  });
}

const storefrontLabels={"es":{"headline":"Vende en Vinted. Automatiza el resto.","sub":"Dedica menos tiempo a las tareas repetitivas con las herramientas de IA, ventas e inventario de Vinbot.","features":"Funcionalidades","pricing":"Precios","reviews":"Opiniones sobre Vinbot","reviewDesc":"Experiencias de nuestra comunidad de vendedores.","reviewEmpty":"¿Ya utilizas Vinbot? Cuéntanos tu experiencia.","reviewCTA":"Compartir mi opinión","faq":"Preguntas frecuentes","guides":"Guías y consejos","guideDesc":"Aprende a configurar Vinbot y gestionar tu tienda.","all":"Ver todas las guías","trial":"Prueba gratuita","duration":"7 días","trialDetails":["Sin tarjeta bancaria","Sin cobro automático al finalizar"],"trialAction":"Probar gratis","note":"Sin tarjeta · 7 días gratis","video":"Presentación de Vinbot","more":"Ver funcionalidades","reviewNav":"Opiniones","help":"Contactar","reviewSubject":"Mi experiencia con Vinbot"},"ca":{"headline":"Ven a Vinted. Automatitza la resta.","sub":"Dedica menys temps a les tasques repetitives amb les eines d’IA, vendes i inventari de Vinbot.","features":"Funcionalitats","pricing":"Preus","reviews":"Opinions sobre Vinbot","reviewDesc":"Experiències de la nostra comunitat de venedors.","reviewEmpty":"Ja utilitzes Vinbot? Explica’ns la teva experiència.","reviewCTA":"Compartir la meva opinió","faq":"Preguntes freqüents","guides":"Guies i consells","guideDesc":"Aprèn a configurar Vinbot i gestionar la botiga.","all":"Veure totes les guies","trial":"Prova gratuïta","duration":"7 dies","trialDetails":["Sense targeta bancària","Sense cobrament automàtic al final"],"trialAction":"Provar gratis","note":"Sense targeta · 7 dies gratis","video":"Presentació de Vinbot","more":"Veure funcionalitats","reviewNav":"Opinions","help":"Contactar","reviewSubject":"La meva experiència amb Vinbot"},"en":{"headline":"Sell on Vinted. Automate the rest.","sub":"Spend less time on repetitive tasks with Vinbot’s AI, sales and inventory tools.","features":"Features","pricing":"Pricing","reviews":"What sellers say about Vinbot","reviewDesc":"Experiences from our seller community.","reviewEmpty":"Already using Vinbot? Tell us about your experience.","reviewCTA":"Share my review","faq":"Frequently asked questions","guides":"Guides & tips","guideDesc":"Learn to set up Vinbot and manage your shop.","all":"Browse all guides","trial":"Free trial","duration":"7 days","trialDetails":["No payment card","No automatic charge at the end"],"trialAction":"Start free trial","note":"No card · 7 days free","video":"Vinbot introduction","more":"Explore features","reviewNav":"Reviews","help":"Contact","reviewSubject":"My Vinbot experience"},"fr":{"headline":"Vendez sur Vinted. Automatisez le reste.","sub":"Consacrez moins de temps aux tâches répétitives avec les outils IA, vente et inventaire de Vinbot.","features":"Fonctionnalités","pricing":"Tarifs","reviews":"Les avis sur Vinbot","reviewDesc":"Les expériences de notre communauté de vendeurs.","reviewEmpty":"Vous utilisez déjà Vinbot ? Partagez votre expérience.","reviewCTA":"Partager mon avis","faq":"Questions fréquentes","guides":"Guides et conseils","guideDesc":"Apprenez à configurer Vinbot et à gérer votre boutique.","all":"Voir tous les guides","trial":"Essai gratuit","duration":"7 jours","trialDetails":["Sans carte bancaire","Sans débit automatique à la fin"],"trialAction":"Essayer gratuitement","note":"Sans carte · 7 jours gratuits","video":"Présentation de Vinbot","more":"Voir les fonctionnalités","reviewNav":"Avis","help":"Contact","reviewSubject":"Mon expérience avec Vinbot"}};
function storefrontText(){const t=storefrontLabels[activeLocale];const trial=document.querySelector('#pricing-trial-line');if(trial)trial.textContent={"es":"Pruébalo 7 días gratis · Sin tarjeta · 0 € hoy","ca":"Prova-ho 7 dies gratis · Sense targeta · 0 € avui","en":"Try 7 days free · No card · €0 today","fr":"Essayez 7 jours gratuitement · Sans carte · 0 € aujourd’hui"}[activeLocale]||extraLocales[activeLocale]?.trialLine;document.querySelectorAll('[data-storefront]').forEach(e=>{if(t[e.dataset.storefront])e.textContent=t[e.dataset.storefront];});const link=document.querySelector('#review-contact');if(link)link.href='mailto:pol@vinbot.app?subject='+encodeURIComponent(t.reviewSubject);}
const reviewUi={"es":{"demo":"Vista de diseño: ejemplos ficticios, no opiniones de clientes.","example":"Ejemplo ficticio","show":"Ver todas las opiniones","less":"Ver menos","count":"opiniones publicadas","empty":"Todavía no hay opiniones publicadas. ¿Utilizas Vinbot? Comparte tu experiencia real."},"ca":{"demo":"Vista de disseny: exemples ficticis, no opinions de clients.","example":"Exemple fictici","show":"Veure totes les opinions","less":"Veure'n menys","count":"opinions publicades","empty":"Encara no hi ha opinions publicades. Utilitzes Vinbot? Comparteix la teva experiència real."},"en":{"demo":"Design preview: fictional examples, not customer reviews.","example":"Fictional example","show":"Show all reviews","less":"Show fewer","count":"published reviews","empty":"No reviews have been published yet. Using Vinbot? Share your real experience."},"fr":{"demo":"Aperçu du design : exemples fictifs, pas des avis clients.","example":"Exemple fictif","show":"Voir tous les avis","less":"Voir moins","count":"avis publiés","empty":"Aucun avis publié pour le moment. Vous utilisez Vinbot ? Partagez votre expérience réelle."}};
async function renderStorefrontReviews(){
  const grid=document.querySelector('#reviews-grid');if(!grid)return;
  const section=grid.closest('section'),t=reviewUi[activeLocale],invite=section.querySelector('.review-invite p');
  const previewHost=location.hostname.endsWith('.app.github.dev')||['localhost','127.0.0.1'].includes(location.hostname);
  const demo=previewHost&&new URLSearchParams(location.search).get('reviews-preview')==='1'&&!extraLocales[activeLocale];
  if(invite)invite.textContent=t.empty;
  try{
    const response=await fetch(demo?'/content/reviews-design-preview.json':'/content/reviews.json',{cache:'no-cache'});if(!response.ok)return;
    const data=await response.json();
    const entries=demo?(data.examples||[]).map(x=>({name:t.example,rating:5,text:x.locales[activeLocale]})):(data.reviews||[]).filter(x=>x.published===true&&x.confirmed===true&&typeof x.name==='string'&&x.name.trim()&&(x.rating==null||(Number.isInteger(x.rating)&&x.rating>=1&&x.rating<=5))&&typeof(x.locales?.[activeLocale]||x.text)==='string'&&(x.locales?.[activeLocale]||x.text).trim());
    if(!entries.length)return;
    if(demo){const notice=document.createElement('p');notice.className='review-demo-notice';notice.setAttribute('role','note');notice.textContent=t.demo;grid.before(notice);}
    else if(invite){invite.textContent=storefrontLabels[activeLocale].reviewEmpty;}
    const makeCard=x=>{
      const card=document.createElement('article');card.className='review-card';
      const stars=document.createElement('div');stars.className='review-stars';if(Number.isInteger(x.rating)){stars.setAttribute('aria-label',x.rating+'/5'+(demo?' · '+t.example:''));stars.textContent='★'.repeat(x.rating)+'☆'.repeat(5-x.rating);}else{stars.hidden=true;}
      const quote=document.createElement('blockquote');quote.textContent=x.locales?.[activeLocale]||x.text;quote.lang=x.locales?.[activeLocale]?activeLocale:(x.originalLocale||'es');
      const author=document.createElement('div');author.className='review-author-row';
      const avatar=document.createElement('span');avatar.className='review-avatar';avatar.setAttribute('aria-hidden','true');
      const initials=demo?'':x.name.trim().split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]||'').join('').toLocaleUpperCase();
      if(initials)avatar.textContent=initials;else avatar.append(makeIcon('user-round'));
      if(!demo&&x.photoConsent===true&&typeof x.photo==='string'&&/^\/assets\/vinbot\/reviews\/[a-zA-Z0-9._-]+\.(?:webp|png|jpe?g)$/i.test(x.photo)){
        const photo=document.createElement('img');photo.src=x.photo;photo.alt='';photo.loading='lazy';photo.width=40;photo.height=40;photo.addEventListener('error',()=>photo.remove(),{once:true});avatar.append(photo);
      }
      const name=document.createElement('p');name.className='review-author';name.textContent=x.name;
      author.append(avatar,name);card.append(stars,quote,author);return card;
    };
    const controls={
      es:{pause:'Pausar reseñas',resume:'Reanudar reseñas',label:'Opiniones en desplazamiento continuo'},
      ca:{pause:'Atura les ressenyes',resume:'Reprèn les ressenyes',label:'Opinions en desplaçament continu'},
      en:{pause:'Pause reviews',resume:'Resume reviews',label:'Continuously scrolling reviews'},
      fr:{pause:'Mettre les avis en pause',resume:'Reprendre les avis',label:'Avis en défilement continu'}
    }[activeLocale]||{pause:extraLocales[activeLocale].pause,resume:extraLocales[activeLocale].resume,label:extraLocales[activeLocale].motion};
    grid.replaceChildren();
    if(entries.length<4){
      grid.append(...entries.map(makeCard));grid.hidden=false;window.lucide?.createIcons();return;
    }
    grid.classList.add('review-marquee');
    grid.setAttribute('role','region');grid.setAttribute('aria-label',controls.label);
    // Two rows of independent reviews, moving in opposite directions.
    const rows=[entries.filter((_,i)=>i%2===0),entries.filter((_,i)=>i%2===1)];
    for(const [index,items] of rows.entries()){
      const viewport=document.createElement('div');viewport.className='review-marquee-viewport';viewport.tabIndex=0;
      const track=document.createElement('div');track.className='review-marquee-track'+(index?' is-reverse':'');
      track.style.setProperty('--review-duration',Math.max(28,items.length*7)+'s');
      const group=document.createElement('div');group.className='review-marquee-group';
      for(const item of items)group.append(makeCard(item));
      const clone=group.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.classList.add('review-marquee-clone');clone.inert=true;
      track.append(group,clone);viewport.append(track);grid.append(viewport);
    }
    const toggle=document.createElement('button');toggle.type='button';toggle.className='review-motion-toggle';toggle.setAttribute('aria-controls','reviews-grid');
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused=preference.matches;
    const sync=()=>{grid.classList.toggle('is-paused',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?controls.resume:controls.pause;toggle.hidden=preference.matches;};
    toggle.addEventListener('click',()=>{paused=!paused;sync();});
    preference.addEventListener?.('change',event=>{paused=event.matches;sync();});
    grid.after(toggle);sync();grid.hidden=false;window.lucide?.createIcons();
  }catch(e){console.warn('Vinbot reviews unavailable',e);}
}

const extraLocales={"de":{"headline":"Verkaufe auf Vinted. Automatisiere den Rest.","sub":"Spare Zeit bei wiederkehrenden Aufgaben mit den KI-, Verkaufs- und Inventar-Tools von Vinbot.","features":"Funktionen","pricing":"Preise","reviews":"Was Verkäufer über Vinbot sagen","reviewDesc":"Erfahrungen unserer Verkäufer-Community.","reviewEmpty":"Du nutzt Vinbot bereits? Teile deine Erfahrung.","reviewCTA":"Bewertung teilen","faq":"Häufig gestellte Fragen","guides":"Anleitungen & Tipps","guideDesc":"Anleitungen zum Einrichten von Vinbot (derzeit auf Englisch).","all":"Alle Anleitungen auf Englisch","trialAction":"Kostenlos testen","note":"Ohne Karte · 7 Tage gratis","more":"Funktionen entdecken","reviewNav":"Bewertungen","reviewSubject":"Meine Erfahrung mit Vinbot","trial":"7 Tage kostenlos testen","trialLine":"7 Tage kostenlos · Ohne Karte · Heute 0 €","trialShort":"Ohne Karte · Heute 0 €","login":"Anmelden","language":"Sprache ändern","skip":"Zum Inhalt","open":"Menü öffnen","close":"Menü schließen","monthly":"Monatlich","annual":"Jährlich (20 % Rabatt)","month":"/Monat","year":"/Jahr","vat":"Inkl. MwSt.","popular":"Am beliebtesten","recommended":"Empfohlen","comparison":"Alle Funktionen vergleichen","feature":"Funktion","included":"Enthalten","excluded":"Nicht enthalten","coming":"Demnächst","account":"1 Vinted-Konto enthalten.","extra":"5 Vinted-Konten enthalten. Jedes weitere Konto: 19,99 €/Monat.","priceNote":"Verwalte dein Abonnement direkt in Vinbot.","beta":"Käuferzufriedenheit (Beta) – geschätzter NPS.","product":"Produkt","access":"Zugang","legal":"Rechtliches (Englisch)","privacy":"Datenschutz (Englisch)","terms":"Bedingungen (Englisch)","contact":"Kontakt","tagline":"Dein Automatisierungsassistent für Vinted.","independent":"Vinbot ist unabhängig und nicht mit Vinted verbunden.","video":"Vinbot in Aktion","missing":"Das deutsche Video ist noch nicht verfügbar.","pause":"Bewertungen pausieren","resume":"Bewertungen fortsetzen","motion":"Automatisch scrollende Bewertungen","empty":"Noch keine veröffentlichten Bewertungen.","guideError":"Anleitungen konnten nicht geladen werden.","groups":["Verkauf und Automatisierung","Anzeigen und Inventar","Chats, Bestellungen und Versand","Geschäftsverwaltung","Kontrolle und Datenschutz"],"tiles":"Verhandlungsbot|KI-Antworten für Käufer|Angebote an Favoriten|Nachfassen bei Chats|Nachrichten nach dem Verkauf|KI-Anzeigen aus Fotos|Automatische Neueinstellung|Neueinstellung zu Stoßzeiten|Entwürfe veröffentlichen|Inventar|Einkaufspakete und Rentabilität|Cloud-Fotobibliothek|Chats und Angebote|Versandkalender|Individuelle Benachrichtigungen|Analysen und Ziele|Buchhaltung|Follower|Integrierter Assistent|Mehrkontenverwaltung|Anzeigen zwischen Konten verschieben|Käuferzufriedenheit (Beta)|Privatmodus|Mobiler Zugriff","planDesc":["Das Wesentliche zur Automatisierung deines Shops.","KI, automatische Angebote und Analysen für deinen Verkauf.","Alle Pro-Funktionen und zentrale Mehrkontenverwaltung."],"basicLabels":"Aktive Anzeigen: 150|KI-Anzeigen pro Monat: 30|Verhandlungsbot|Automatische Neueinstellung|Chats und Angebote|Versandkalender|Individuelle Benachrichtigungen|Assistenten-Antworten pro Tag: 3|Support: E-Mail","proLabels":"Aktive Anzeigen: unbegrenzt|KI-Anzeigen pro Monat: unbegrenzt|Verhandlungsbot|KI-Antworten für Käufer|Angebote an Favoriten|Nachfassen bei Chats|Automatische Neueinstellung|Neueinstellung zu Stoßzeiten|Entwürfe veröffentlichen|Einkaufspakete und Rentabilität|Cloud-Fotobibliothek|Chats und Angebote|Versandkalender|Individuelle Benachrichtigungen|Analysen und Ziele|Buchhaltung|Follower|Assistenten-Antworten pro Tag: 10|Support: bevorzugte E-Mail","enterpriseLabels":"Alles aus Pro|Enthaltene Konten: 5|5 Vinted-Konten enthalten. Jedes weitere Konto: 19,99 €/Monat.|Mehrkontenverwaltung|Anzeigen zwischen Konten verschieben|Käuferzufriedenheit (Beta)|Assistenten-Antworten pro Tag: 30|Support: bevorzugt mit Anruf","rowLabels":"Aktive Anzeigen|KI-Anzeigen pro Monat|Assistenten-Antworten pro Tag|Enthaltene Konten|Zusatzkonto|Support|Verhandlungsbot|KI-Antworten für Käufer|Angebote an Favoriten|Nachfassen bei Chats|Automatische Neueinstellung|Neueinstellung zu Stoßzeiten|Entwürfe veröffentlichen|Einkaufspakete und Rentabilität|Cloud-Fotobibliothek|Chats und Angebote|Versandkalender|Individuelle Benachrichtigungen|Analysen und Ziele|Buchhaltung|Follower|Mehrkontenverwaltung|Anzeigen zwischen Konten verschieben|Käuferzufriedenheit (Beta)","values":["Unbegrenzt","19,99 €/Monat","E-Mail","Bevorzugte E-Mail","Bevorzugt mit Anruf"],"faqs":[["Was ist Vinbot?","Automatisierung, KI, Inventar und Geschäftsverwaltung an einem Ort."],["Was beinhaltet der kostenlose Test?","7 Tage kostenlos, ohne Karte und ohne automatische Abbuchung nach Ablauf."],["Wie unterscheiden sich die Tarife?","Basic: 150 Anzeigen und 30 KI-Anzeigen pro Monat. Pro: unbegrenzte Anzeigen, KI-Antworten und Analysen. Enterprise: 5 Konten."],["Welcher Tarif unterstützt mehrere Konten?","Enterprise enthält 5 Konten. Jedes weitere kostet 19,99 €/Monat."],["Ist die automatische Neueinstellung enthalten?","Ja, in allen Tarifen. Pro und Enterprise bieten auch Stoßzeiten."],["Ist Vinbot mit Vinted verbunden?","Nein. Vinbot ist unabhängig. Beachte die Bedingungen von Vinted."],["Wie kündige ich?","Verwalte die Kündigung in deinem Vinbot-Konto und beachte die geltenden Bedingungen."]]},"it":{"headline":"Vendi su Vinted. Automatizza il resto.","sub":"Dedica meno tempo alle attività ripetitive con gli strumenti di IA, vendita e inventario di Vinbot.","features":"Funzionalità","pricing":"Prezzi","reviews":"Le opinioni su Vinbot","reviewDesc":"Le esperienze della nostra community di venditori.","reviewEmpty":"Usi già Vinbot? Raccontaci la tua esperienza.","reviewCTA":"Condividi la tua opinione","faq":"Domande frequenti","guides":"Guide e consigli","guideDesc":"Impara a configurare Vinbot (guide attualmente in inglese).","all":"Tutte le guide in inglese","trialAction":"Prova gratis","note":"Senza carta · 7 giorni gratis","more":"Scopri le funzionalità","reviewNav":"Recensioni","reviewSubject":"La mia esperienza con Vinbot","trial":"Prova gratis per 7 giorni","trialLine":"7 giorni gratis · Senza carta · 0 € oggi","trialShort":"Senza carta · 0 € oggi","login":"Accedi","language":"Cambia lingua","skip":"Vai al contenuto","open":"Apri menu","close":"Chiudi menu","monthly":"Mensile","annual":"Annuale (sconto 20%)","month":"/mese","year":"/anno","vat":"IVA inclusa","popular":"Più popolare","recommended":"Consigliato","comparison":"Confronta tutte le funzionalità","feature":"Funzionalità","included":"Incluso","excluded":"Non incluso","coming":"In arrivo","account":"1 account Vinted incluso.","extra":"5 account Vinted inclusi. Ogni account aggiuntivo: 19,99 €/mese.","priceNote":"Gestisci l’abbonamento direttamente in Vinbot.","beta":"Soddisfazione acquirenti (beta) – NPS stimato.","product":"Prodotto","access":"Accesso","legal":"Informazioni legali (inglese)","privacy":"Privacy (inglese)","terms":"Condizioni (inglese)","contact":"Contatti","tagline":"Il tuo assistente per automatizzare Vinted.","independent":"Vinbot è indipendente e non è affiliato a Vinted.","video":"Vinbot in azione","missing":"Il video in italiano non è ancora disponibile.","pause":"Metti in pausa le recensioni","resume":"Riprendi le recensioni","motion":"Recensioni a scorrimento continuo","empty":"Non ci sono ancora recensioni pubblicate.","guideError":"Impossibile caricare le guide.","groups":["Vendite e automazione","Annunci e inventario","Chat, ordini e spedizioni","Gestione dell’attività","Controllo e privacy"],"tiles":"Bot di negoziazione|Risposte IA agli acquirenti|Offerte ai preferiti|Follow-up delle chat|Messaggi post-vendita|Annunci IA da foto|Ripubblicazione automatica|Ripubblicazione nelle ore di punta|Pubblicazione bozze|Inventario|Lotti e redditività|Foto nel cloud|Chat e offerte|Calendario spedizioni|Avvisi personalizzati|Analisi e obiettivi|Contabilità|Follower|Assistente integrato|Gestione multi-account|Trasferimento annunci tra account|Soddisfazione acquirenti (beta)|Modalità privata|Accesso da mobile","planDesc":["L’essenziale per automatizzare il tuo negozio.","IA, offerte automatiche e analisi per le tue vendite.","Tutto Pro e gestione centralizzata di più account."],"basicLabels":"Annunci attivi: 150|Annunci IA al mese: 30|Bot di negoziazione|Ripubblicazione automatica|Chat e offerte|Calendario spedizioni|Avvisi personalizzati|Risposte assistente al giorno: 3|Supporto: email","proLabels":"Annunci attivi: illimitati|Annunci IA al mese: illimitati|Bot di negoziazione|Risposte IA agli acquirenti|Offerte ai preferiti|Follow-up delle chat|Ripubblicazione automatica|Ripubblicazione nelle ore di punta|Pubblicazione bozze|Lotti e redditività|Foto nel cloud|Chat e offerte|Calendario spedizioni|Avvisi personalizzati|Analisi e obiettivi|Contabilità|Follower|Risposte assistente al giorno: 10|Supporto: email prioritaria","enterpriseLabels":"Tutto Pro|Account inclusi: 5|5 account Vinted inclusi. Ogni account aggiuntivo: 19,99 €/mese.|Gestione multi-account|Trasferimento annunci tra account|Soddisfazione acquirenti (beta)|Risposte assistente al giorno: 30|Supporto: prioritario con chiamata","rowLabels":"Annunci attivi|Annunci IA al mese|Risposte assistente al giorno|Account inclusi|Account aggiuntivo|Supporto|Bot di negoziazione|Risposte IA agli acquirenti|Offerte ai preferiti|Follow-up delle chat|Ripubblicazione automatica|Ripubblicazione nelle ore di punta|Pubblicazione bozze|Lotti e redditività|Foto nel cloud|Chat e offerte|Calendario spedizioni|Avvisi personalizzati|Analisi e obiettivi|Contabilità|Follower|Gestione multi-account|Trasferimento annunci tra account|Soddisfazione acquirenti (beta)","values":["Illimitati","19,99 €/mese","Email","Email prioritaria","Prioritario con chiamata"],"faqs":[["Cos’è Vinbot?","Automazione, IA, catalogo e gestione dell’attività in un unico spazio."],["Cosa include la prova gratuita?","7 giorni gratuiti, senza carta e senza addebito automatico al termine."],["Quali sono le differenze tra i piani?","Basic: 150 annunci e 30 annunci IA al mese. Pro: annunci illimitati, IA e analisi. Enterprise: 5 account."],["Quale piano supporta più account?","Enterprise include 5 account. Ogni account aggiuntivo costa 19,99 €/mese."],["La ripubblicazione automatica è inclusa?","Sì, in tutti i piani. Pro ed Enterprise includono anche le ore di punta."],["Vinbot è affiliato a Vinted?","No. Vinbot è indipendente. Rispetta le condizioni di Vinted."],["Come posso disdire?","Gestisci la disdetta dal tuo account Vinbot e consulta le condizioni applicabili."]]},"pt":{"headline":"Vende na Vinted. Automatiza o resto.","sub":"Dedica menos tempo a tarefas repetitivas com as ferramentas de IA, vendas e inventário da Vinbot.","features":"Funcionalidades","pricing":"Preços","reviews":"Opiniões sobre a Vinbot","reviewDesc":"Experiências da nossa comunidade de vendedores.","reviewEmpty":"Já utilizas a Vinbot? Partilha a tua experiência.","reviewCTA":"Partilhar a minha opinião","faq":"Perguntas frequentes","guides":"Guias e dicas","guideDesc":"Aprende a configurar a Vinbot (guias atualmente em inglês).","all":"Ver todos os guias em inglês","trialAction":"Experimentar grátis","note":"Sem cartão · 7 dias grátis","more":"Explorar funcionalidades","reviewNav":"Opiniões","reviewSubject":"A minha experiência com a Vinbot","trial":"Experimentar 7 dias grátis","trialLine":"7 dias grátis · Sem cartão · 0 € hoje","trialShort":"Sem cartão · 0 € hoje","login":"Iniciar sessão","language":"Alterar idioma","skip":"Saltar para o conteúdo","open":"Abrir menu","close":"Fechar menu","monthly":"Mensal","annual":"Anual (20% de desconto)","month":"/mês","year":"/ano","vat":"IVA incluído","popular":"Mais popular","recommended":"Recomendado","comparison":"Comparar todas as funcionalidades","feature":"Funcionalidade","included":"Incluído","excluded":"Não incluído","coming":"Em breve","account":"1 conta Vinted incluída.","extra":"5 contas Vinted incluídas. Cada conta adicional: 19,99 €/mês.","priceNote":"Gere a subscrição diretamente na Vinbot.","beta":"Satisfação dos compradores (beta) – NPS estimado.","product":"Produto","access":"Acesso","legal":"Informação legal (inglês)","privacy":"Privacidade (inglês)","terms":"Condições (inglês)","contact":"Contacto","tagline":"O teu assistente de automatização para a Vinted.","independent":"A Vinbot é independente e não está afiliada à Vinted.","video":"Vinbot em ação","missing":"O vídeo em português ainda não está disponível.","pause":"Pausar opiniões","resume":"Retomar opiniões","motion":"Opiniões em movimento contínuo","empty":"Ainda não há opiniões publicadas.","guideError":"Não foi possível carregar os guias.","groups":["Vendas e automatização","Anúncios e inventário","Conversas, encomendas e envios","Gestão do negócio","Controlo e privacidade"],"tiles":"Bot negociador|Respostas IA a compradores|Ofertas a favoritos|Seguimento de conversas|Mensagens pós-venda|Anúncios IA a partir de fotos|Republicação automática|Republicação em horas de ponta|Publicar rascunhos|Inventário|Lotes e rentabilidade|Fotos na nuvem|Conversas e ofertas|Calendário de envios|Alertas personalizados|Análises e objetivos|Contabilidade|Seguidores|Assistente integrado|Gestão multicontas|Transferir anúncios entre contas|Satisfação dos compradores (beta)|Modo privado|Acesso móvel","planDesc":["O essencial para automatizar a tua loja.","IA, ofertas automáticas e análises para gerir vendas.","Tudo do Pro e gestão centralizada de várias contas."],"basicLabels":"Anúncios ativos: 150|Anúncios IA por mês: 30|Bot negociador|Republicação automática|Conversas e ofertas|Calendário de envios|Alertas personalizados|Respostas do assistente por dia: 3|Apoio: email","proLabels":"Anúncios ativos: ilimitados|Anúncios IA por mês: ilimitados|Bot negociador|Respostas IA a compradores|Ofertas a favoritos|Seguimento de conversas|Republicação automática|Republicação em horas de ponta|Publicar rascunhos|Lotes e rentabilidade|Fotos na nuvem|Conversas e ofertas|Calendário de envios|Alertas personalizados|Análises e objetivos|Contabilidade|Seguidores|Respostas do assistente por dia: 10|Apoio: email prioritário","enterpriseLabels":"Tudo do Pro|Contas incluídas: 5|5 contas Vinted incluídas. Cada conta adicional: 19,99 €/mês.|Gestão multicontas|Transferir anúncios entre contas|Satisfação dos compradores (beta)|Respostas do assistente por dia: 30|Apoio: prioritário com chamada","rowLabels":"Anúncios ativos|Anúncios IA por mês|Respostas do assistente por dia|Contas incluídas|Conta adicional|Apoio|Bot negociador|Respostas IA a compradores|Ofertas a favoritos|Seguimento de conversas|Republicação automática|Republicação em horas de ponta|Publicar rascunhos|Lotes e rentabilidade|Fotos na nuvem|Conversas e ofertas|Calendário de envios|Alertas personalizados|Análises e objetivos|Contabilidade|Seguidores|Gestão multicontas|Transferir anúncios entre contas|Satisfação dos compradores (beta)","values":["Ilimitados","19,99 €/mês","Email","Email prioritário","Prioritário com chamada"],"faqs":[["O que é a Vinbot?","Automatização, IA, catálogo e gestão do negócio num único espaço."],["O que inclui a prova gratuita?","7 dias grátis, sem cartão e sem cobrança automática no final."],["Qual é a diferença entre planos?","Basic: 150 anúncios e 30 anúncios IA por mês. Pro: anúncios ilimitados, IA e análises. Enterprise: 5 contas."],["Qual plano permite várias contas?","Enterprise inclui 5 contas. Cada conta adicional custa 19,99 €/mês."],["A republicação automática está incluída?","Sim, em todos os planos. Pro e Enterprise incluem também horas de ponta."],["A Vinbot é afiliada à Vinted?","Não. A Vinbot é independente. Respeita as condições da Vinted."],["Como posso cancelar?","Gere o cancelamento na tua conta Vinbot e consulta as condições aplicáveis."]]}};
for(const [locale,d] of Object.entries(extraLocales)){
  const en=copy.en;
  const labels=[d.basicLabels,d.proLabels,d.enterpriseLabels].map(x=>x.split('|'));
  const tiles=d.tiles.split('|'),rows=d.rowLabels.split('|');
  let ix=0,rx=0;
  productContent[locale]={...productContent.en,groups:productContent.en.groups.map((g,i)=>({...g,title:d.groups[i],items:g.items.map(item=>({...item,title:tiles[ix++]}))}))};
  const valueMap=Object.fromEntries(['Unlimited','€19.99/mo','Email','Priority email','Priority with call'].map((v,i)=>[v,d.values[i]]));
  copy[locale]={...en,title:'Vinbot | '+d.headline,description:d.sub,skip:d.skip,navFeatures:d.features,navPlans:d.pricing,navGuides:d.guides,navFaq:d.faq,login:d.login,language:d.language,menuOpen:d.open,menuClose:d.close,heroPrimary:d.trial,mobileCta:d.trial,choosePlan:d.trial,morePopular:d.popular,recommendedForYou:d.recommended,monthlyLabel:d.monthly,annualLabel:d.annual,monthly:d.month,annual:d.year,billingPeriodLabel:d.pricing,vatIncluded:d.vat,pricePerAccount:d.account,enterpriseAccountNote:d.extra,comparisonAccountLabel:d.extra,comparisonTitle:d.comparison,comparisonRegionLabel:d.comparison,comparisonFeature:d.feature,included:d.included,notIncluded:d.excluded,comingSoon:d.coming,pricingNote:d.priceNote,pendingFeaturesNote:d.beta,footerProduct:d.product,footerAccess:d.access,footerLegal:d.legal,footerPrivacy:d.privacy,footerTerms:d.terms,footerContact:d.contact,footerTagline:d.tagline,footerNotice:d.independent,faqs:d.faqs,
  plans:en.plans.map((p,i)=>({...p,description:d.planDesc[i],features:p.features.map((feature,j)=>({...feature,label:labels[i][j]}))})),
  comparisonGroups:en.comparisonGroups.map((g,i)=>({...g,title:d.groups[[3,0,1,2,3][i]],rows:g.rows.map(row=>({...row,label:rows[rx++],values:row.values.map(v=>valueMap[v]??v)}))}))};
  presentationCopy[locale]={...presentationCopy.en,kicker:d.video,title:d.video,description:d.sub,caption:d.video,placeholder:d.missing,pending:d.missing,benefits:d.features,explore:d.more,watch:d.video,trial:d.trialShort,nav:d.features,alt:d.video};
  storefrontLabels[locale]={...d};
  guideDirectoryCopy[locale]={all:d.all,error:d.guideError};
  reviewUi[locale]={...reviewUi.en,empty:d.empty};
}

// Clear value proposition and section headings, shared by every homepage locale.
const conversionHeadings={"es":{"headline":"Vende en Vinted con menos trabajo.","sub":"Automatiza ofertas y republicaciones, crea anuncios con IA y gestiona tu tienda desde un solo lugar.","featuresTitle":"Todo lo que puedes hacer con Vinbot","featuresIntro":"Elige una herramienta para descubrir cómo funciona.","pricingTitle":"Elige el plan que se adapta a tu tienda","reviews":"La experiencia de quienes ya usan Vinbot","faq":"Resolvemos tus dudas antes de empezar","guides":"Empieza con ayuda, a tu ritmo"},"ca":{"headline":"Ven a Vinted amb menys feina.","sub":"Automatitza ofertes i republicacions, crea anuncis amb IA i gestiona la botiga des d’un sol lloc.","featuresTitle":"Tot el que pots fer amb Vinbot","featuresIntro":"Tria una eina per descobrir com funciona.","pricingTitle":"Tria el pla que s’adapta a la teva botiga","reviews":"L’experiència de qui ja fa servir Vinbot","faq":"Resolem els teus dubtes abans de començar","guides":"Comença amb ajuda, al teu ritme"},"en":{"headline":"Sell on Vinted with less work.","sub":"Automate offers and relisting, create AI listings and manage your shop in one place.","featuresTitle":"Everything you can do with Vinbot","featuresIntro":"Choose a tool to see how it works.","pricingTitle":"Choose the plan that fits your shop","reviews":"Experiences from people using Vinbot","faq":"Your questions, answered before you start","guides":"Get started with help, at your pace"},"fr":{"headline":"Vendez sur Vinted avec moins d’efforts.","sub":"Automatisez les offres et les republications, créez des annonces avec l’IA et gérez votre boutique au même endroit.","featuresTitle":"Tout ce que vous pouvez faire avec Vinbot","featuresIntro":"Choisissez un outil pour découvrir son fonctionnement.","pricingTitle":"Choisissez la formule adaptée à votre boutique","reviews":"L’expérience des personnes qui utilisent Vinbot","faq":"Vos questions avant de commencer","guides":"Commencez avec de l’aide, à votre rythme"},"de":{"headline":"Verkaufe auf Vinted mit weniger Aufwand.","sub":"Automatisiere Angebote und das erneute Einstellen, erstelle Anzeigen mit KI und verwalte deinen Shop an einem Ort.","featuresTitle":"Das kannst du mit Vinbot tun","featuresIntro":"Wähle ein Tool und erfahre, wie es funktioniert.","pricingTitle":"Wähle den passenden Tarif für deinen Shop","reviews":"Erfahrungen von Menschen, die Vinbot nutzen","faq":"Deine Fragen vor dem Start beantwortet","guides":"Starte mit Hilfe in deinem Tempo"},"it":{"headline":"Vendi su Vinted con meno lavoro.","sub":"Automatizza offerte e ripubblicazioni, crea annunci con l’IA e gestisci il negozio da un unico posto.","featuresTitle":"Tutto quello che puoi fare con Vinbot","featuresIntro":"Scegli uno strumento e scopri come funziona.","pricingTitle":"Scegli il piano adatto al tuo negozio","reviews":"Le esperienze di chi usa già Vinbot","faq":"Le risposte alle tue domande prima di iniziare","guides":"Inizia con una guida, al tuo ritmo"},"pt":{"headline":"Vende na Vinted com menos trabalho.","sub":"Automatiza ofertas e republicações, cria anúncios com IA e gere a tua loja num só lugar.","featuresTitle":"Tudo o que podes fazer com a Vinbot","featuresIntro":"Escolhe uma ferramenta para descobrires como funciona.","pricingTitle":"Escolhe o plano que se adapta à tua loja","reviews":"A experiência de quem já usa a Vinbot","faq":"As tuas dúvidas antes de começares","guides":"Começa com ajuda, ao teu ritmo"}};
for (const [locale, text] of Object.entries(conversionHeadings)) {
  Object.assign(storefrontLabels[locale], text);
  copy[locale].title = 'Vinbot | ' + text.headline;
  copy[locale].description = text.sub;
}

const campaignCopy={"es":{"hint":"Introduce cualquier número de referidos, también por encima de 100.","invalid":"Introduce un número entero válido, igual o superior a cero.","more":"Explora todas las funciones","automation":["Automatiza las tareas repetitivas de tu Vinted.","Configura la negociación, las ofertas a favoritos y el seguimiento de compradores desde Vinbot."],"ai":["Crea anuncios con IA a partir de tus fotos.","Prepara títulos, descripciones y borradores. Revisa los datos antes de publicar y organiza tu inventario."],"business":["Gestiona tu negocio de Vinted desde un solo panel.","Organiza inventario, lotes, pedidos y resultados. Consulta tus ingresos y gastos y gestiona las cuentas que tengas autorizadas."]},"ca":{"hint":"Introdueix qualsevol nombre de referits, també per sobre de 100.","invalid":"Introdueix un nombre enter vàlid, igual o superior a zero.","more":"Explora totes les funcionalitats","automation":["Automatitza les tasques repetitives del teu Vinted.","Configura la negociació, les ofertes a favorits i el seguiment de compradors des de Vinbot."],"ai":["Crea anuncis amb IA a partir de les teves fotos.","Prepara títols, descripcions i esborranys. Revisa les dades abans de publicar i organitza l’inventari."],"business":["Gestiona el teu negoci de Vinted des d’un sol panell.","Organitza inventari, lots, comandes i resultats. Consulta ingressos i despeses i gestiona els comptes que tinguis autoritzats."]},"en":{"hint":"Enter any number of referrals, including more than 100.","invalid":"Enter a valid whole number of zero or more.","more":"Explore all features","automation":["Automate repetitive work on Vinted.","Configure negotiations, offers to favourites and buyer follow-ups in Vinbot."],"ai":["Create AI listings from your photos.","Prepare titles, descriptions and drafts. Check details before publishing and organise inventory."],"business":["Manage your Vinted business from one dashboard.","Organise inventory, lots, orders and results. Review income and expenses and manage accounts you are authorised to use."]},"fr":{"hint":"Saisissez un nombre de parrainages, même supérieur à 100.","invalid":"Saisissez un nombre entier valide supérieur ou égal à zéro.","more":"Découvrir toutes les fonctionnalités","automation":["Automatisez les tâches répétitives sur Vinted.","Configurez la négociation, les offres aux favoris et le suivi des acheteurs dans Vinbot."],"ai":["Créez des annonces IA à partir de vos photos.","Préparez titres, descriptions et brouillons. Vérifiez les données avant publication et organisez votre inventaire."],"business":["Gérez votre activité Vinted depuis un tableau de bord.","Organisez inventaire, lots, commandes et résultats. Consultez recettes et dépenses et gérez les comptes autorisés."]},"de":{"hint":"Gib eine beliebige Anzahl geworbener Nutzer ein, auch mehr als 100.","invalid":"Gib eine gültige ganze Zahl ab null ein.","more":"Alle Funktionen entdecken","automation":["Automatisiere wiederkehrende Aufgaben auf Vinted.","Konfiguriere Verhandlungen, Angebote an Favoriten und die Nachverfolgung von Käufern in Vinbot."],"ai":["Erstelle KI-Anzeigen aus deinen Fotos.","Bereite Titel, Beschreibungen und Entwürfe vor. Prüfe die Daten vor der Veröffentlichung und organisiere dein Inventar."],"business":["Verwalte dein Vinted-Geschäft in einem Dashboard.","Organisiere Inventar, Einkaufspakete, Bestellungen und Ergebnisse. Prüfe Einnahmen und Ausgaben und verwalte autorisierte Konten."]},"it":{"hint":"Inserisci qualsiasi numero di utenti invitati, anche oltre 100.","invalid":"Inserisci un numero intero valido, pari o superiore a zero.","more":"Esplora tutte le funzionalità","automation":["Automatizza le attività ripetitive su Vinted.","Configura negoziazioni, offerte ai preferiti e follow-up degli acquirenti in Vinbot."],"ai":["Crea annunci con IA a partire dalle tue foto.","Prepara titoli, descrizioni e bozze. Verifica i dati prima di pubblicare e organizza l’inventario."],"business":["Gestisci la tua attività Vinted da un unico pannello.","Organizza inventario, lotti, ordini e risultati. Controlla entrate e spese e gestisci gli account autorizzati."]},"pt":{"hint":"Introduz qualquer número de utilizadores referidos, mesmo acima de 100.","invalid":"Introduz um número inteiro válido, igual ou superior a zero.","more":"Explorar todas as funcionalidades","automation":["Automatiza as tarefas repetitivas na Vinted.","Configura negociações, ofertas a favoritos e seguimento de compradores na Vinbot."],"ai":["Cria anúncios com IA a partir das tuas fotos.","Prepara títulos, descrições e rascunhos. Revê os dados antes de publicar e organiza o inventário."],"business":["Gere o teu negócio na Vinted num único painel.","Organiza inventário, lotes, encomendas e resultados. Consulta receitas e despesas e gere as contas autorizadas."]}};
const campaignFeatures={automation:['bot-negociador','ofertas-favoritos','seguimiento-chats'],ai:['anuncios-ia','publicar-borradores','inventario'],business:['lotes-rentabilidad','contabilidad','calendario-envios']};
const rawFocus=new URLSearchParams(location.search).get('focus');
const campaignFocus=Object.prototype.hasOwnProperty.call(campaignFeatures,rawFocus)?rawFocus:null;
function setupCampaignLanding(){
 if(!campaignFocus)return;
 const t=campaignCopy[activeLocale],values=t[campaignFocus],heading=document.querySelector('[data-storefront="headline"]'),description=document.querySelector('[data-storefront="sub"]');
 if(!heading||!description)return;
 heading.textContent=values[0];description.textContent=values[1];document.title='Vinbot | '+values[0];document.querySelector('meta[name="description"]')?.setAttribute('content',values[1]);
 const row=document.createElement('div');row.className='campaign-feature-links';
 const groupItems=productContent[activeLocale].groups.flatMap((group,gi)=>group.items.map((item,ii)=>({item,slug:featureGuideIds[gi][ii]})));
 for(const slug of campaignFeatures[campaignFocus]){const data=groupItems.find(x=>x.slug===slug);if(!data)continue;const link=document.createElement('a');link.href=guideUrl(slug);link.dataset.featureId=slug;link.append(makeIcon(data.item.icon),document.createTextNode(data.item.title));row.append(link);}
 const more=document.createElement('a');more.href='#funcionalidades';more.className='campaign-more';more.textContent=t.more+' →';row.append(more);description.after(row);
 document.querySelectorAll('[data-conversion-source]').forEach(a=>a.dataset.campaignFocus=campaignFocus);
 document.body.dataset.campaignFocus=campaignFocus;
}

const planMatchCopy={"es":["Encuentra tu plan","Elige según tu tienda, sin necesidad de registrarte.","Cuentas de Vinted autorizadas","Una","Dos o más","Anuncios activos","Hasta 150","Más de 150","¿Qué necesitas?","Funciones esenciales y hasta 30 anuncios con IA al mes","IA avanzada, más anuncios con IA o analíticas","Ver mi plan","Plan recomendado","Ver detalles del plan","La recomendación se basa en los límites del catálogo, no cambia tu suscripción.","Sigue a tu ritmo","Crea tu cuenta","Regístrate e inicia los 7 días gratis.","Configura Vinbot","Sigue la guía de primeros pasos.","Prueba una función","Comprueba el resultado en tu propia tienda.","Empezar gratis","Ver guía de inicio","Sin tarjeta · 0 € hoy","¿Quieres empezar con ayuda?","Consulta la documentación antes de activar tus herramientas."],"ca":["Troba el teu pla","Tria segons la teva botiga, sense haver-te de registrar.","Comptes de Vinted autoritzats","Un","Dos o més","Anuncis actius","Fins a 150","Més de 150","Què necessites?","Funcions essencials i fins a 30 anuncis amb IA al mes","IA avançada, més anuncis amb IA o analítiques","Veure el meu pla","Pla recomanat","Veure detalls del pla","La recomanació es basa en els límits del catàleg i no modifica la subscripció.","Comença al teu ritme","Crea el teu compte","Registra't i inicia els 7 dies gratuïts.","Configura Vinbot","Segueix la guia de primers passos.","Prova una funció","Comprova el resultat a la teva botiga.","Comença gratis","Veure guia d’inici","Sense targeta · 0 € avui","Vols començar amb ajuda?","Consulta la documentació abans d’activar les eines."],"en":["Find your plan","Choose for your shop without signing up.","Authorised Vinted accounts","One","Two or more","Active listings","Up to 150","More than 150","What do you need?","Essentials and up to 30 AI listings per month","Advanced AI, more AI listings or analytics","Find my plan","Suggested plan","View plan details","The suggestion is based on catalogue limits and does not change your subscription.","Start at your own pace","Create your account","Sign up and start the 7-day free trial.","Set up Vinbot","Follow the getting started guide.","Try one feature","Check the results in your own shop.","Start free","View getting started guide","No card · €0 today","Need help getting started?","Read the documentation before enabling tools."],"fr":["Trouvez votre formule","Choisissez selon votre boutique, sans inscription.","Comptes Vinted autorisés","Un","Deux ou plus","Annonces actives","Jusqu’à 150","Plus de 150","De quoi avez-vous besoin ?","Fonctions essentielles et jusqu’à 30 annonces IA par mois","IA avancée, davantage d’annonces IA ou statistiques","Trouver ma formule","Formule conseillée","Voir les détails","La recommandation repose sur les limites du catalogue et ne modifie pas votre abonnement.","Commencez à votre rythme","Créez votre compte","Inscrivez-vous et démarrez l’essai de 7 jours.","Configurez Vinbot","Suivez le guide de démarrage.","Essayez une fonction","Vérifiez les résultats dans votre boutique.","Commencer gratuitement","Voir le guide de démarrage","Sans carte · 0 € aujourd’hui","Besoin d’aide pour démarrer ?","Consultez la documentation avant d’activer les outils."],"de":["Finde deinen Tarif","Wähle passend zu deinem Shop, ohne Registrierung.","Autorisierte Vinted-Konten","Eines","Zwei oder mehr","Aktive Anzeigen","Bis 150","Mehr als 150","Was brauchst du?","Grundfunktionen und bis zu 30 KI-Anzeigen pro Monat","Erweiterte KI, mehr KI-Anzeigen oder Analysen","Meinen Tarif finden","Empfohlener Tarif","Tarifdetails ansehen","Die Empfehlung basiert auf den Tarifgrenzen und ändert kein Abonnement.","Starte in deinem Tempo","Konto erstellen","Registriere dich für 7 kostenlose Tage.","Vinbot einrichten","Folge der Einführung (Englisch).","Eine Funktion testen","Prüfe die Ergebnisse in deinem Shop.","Kostenlos starten","Einführung ansehen (EN)","Ohne Karte · Heute 0 €","Brauchst du Hilfe beim Start?","Lies die Dokumentation vor der Aktivierung."],"it":["Trova il tuo piano","Scegli in base al tuo negozio, senza registrarti.","Account Vinted autorizzati","Uno","Due o più","Annunci attivi","Fino a 150","Più di 150","Di cosa hai bisogno?","Funzioni essenziali e fino a 30 annunci IA al mese","IA avanzata, più annunci IA o analisi","Trova il mio piano","Piano consigliato","Vedi dettagli del piano","Il suggerimento si basa sui limiti del catalogo e non modifica l’abbonamento.","Inizia al tuo ritmo","Crea il tuo account","Registrati e inizia i 7 giorni gratuiti.","Configura Vinbot","Segui la guida introduttiva (in inglese).","Prova una funzione","Verifica i risultati nel tuo negozio.","Inizia gratis","Vedi la guida (EN)","Senza carta · 0 € oggi","Ti serve aiuto per iniziare?","Consulta la documentazione prima di attivare gli strumenti."],"pt":["Encontra o teu plano","Escolhe conforme a tua loja, sem registo.","Contas Vinted autorizadas","Uma","Duas ou mais","Anúncios ativos","Até 150","Mais de 150","De que precisas?","Funções essenciais e até 30 anúncios IA por mês","IA avançada, mais anúncios IA ou análises","Encontrar o meu plano","Plano sugerido","Ver detalhes do plano","A sugestão baseia-se nos limites do catálogo e não altera a subscrição.","Começa ao teu ritmo","Cria a tua conta","Regista-te e inicia os 7 dias grátis.","Configura a Vinbot","Segue o guia de introdução (em inglês).","Experimenta uma função","Verifica os resultados na tua loja.","Começa grátis","Ver guia (EN)","Sem cartão · 0 € hoje","Precisas de ajuda para começar?","Consulta a documentação antes de ativar as ferramentas."]};
function pickPlan(accounts,volume,needs){return accounts==='multiple'?'enterprise':accounts==='two'||volume==='large'||needs==='advanced'?'pro':'basic';}
function drawPlanMatch(pageCopy,planId){
 const result=document.querySelector('#plan-match-result');if(!result||!planId)return;const plan=pageCopy.plans.find(p=>p.id===planId);if(!plan)return;
 const t=planMatchCopy[activeLocale],make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;};
 const info=make('div','plan-match-info');info.append(make('p','plan-match-label',t[12]),make('strong','plan-match-name',plan.name),make('span','plan-match-price',(selectedBillingPeriod==='annual'?plan.annualPrice:plan.price)+' €'+(selectedBillingPeriod==='annual'?pageCopy.annual:pageCopy.monthly)),make('p','plan-match-reason',plan.description));
 const actions=make('div','plan-match-actions');const trial=make('a','button button-primary',t[22]);trial.href=dashboardUrl;trial.dataset.conversionSource='plan_match';trial.dataset.planId=planId;trial.dataset.billing=selectedBillingPeriod;
 const details=make('button','button button-secondary',t[13]);details.type='button';details.addEventListener('click',()=>{const target=document.querySelector('.pricing-card[data-plan-id="'+planId+'"]');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});}});actions.append(trial,details);result.replaceChildren(info,actions);result.hidden=false;
}
function setupPlanMatch(pageCopy){
 const t=planMatchCopy[activeLocale];document.querySelectorAll('[data-match]').forEach(e=>{e.textContent=t[Number(e.dataset.match)]||e.textContent;});const ac=document.getElementById('match-accounts');if(ac){const labels={es:['Dos','Tres o más'],ca:['Dos','Tres o més'],en:['Two','Three or more'],fr:['Deux','Trois ou plus'],de:['Zwei','Drei oder mehr'],it:['Due','Tre o più'],pt:['Duas','Três ou mais']}[activeLocale]||['Two','Three or more'];ac.querySelector('[value="two"]').textContent=labels[0];ac.querySelector('[value="multiple"]').textContent=labels[1];}
 document.querySelectorAll('[data-start-guide]').forEach(a=>a.href=guideUrl('empezar-con-vinbot'));
 const form=document.querySelector('#plan-match-form');if(!form)return;const get=id=>document.getElementById(id).value;
 form.addEventListener('submit',e=>{e.preventDefault();const id=pickPlan(get('match-accounts'),get('match-volume'),get('match-needs'));renderPricing(pageCopy,id);drawPlanMatch(pageCopy,id);document.dispatchEvent(new CustomEvent('vinbot:conversion-intent',{detail:{event:'plan_recommendation',locale:activeLocale,plan:id}}));window.lucide?.createIcons();});
 form.addEventListener('change',()=>{if(!selectedRecommendedPlan)return;selectedRecommendedPlan=null;const result=document.querySelector('#plan-match-result');result.hidden=true;result.replaceChildren();renderPricing(pageCopy,null);window.lucide?.createIcons();});
}

const polishCopy={"es":["Todas las funciones del plan","Ver todas las guías","¿No sabes qué plan elegir?"],"ca":["Totes les funcions del pla","Veure totes les guies","No saps quin pla triar?"],"en":["All plan features","Browse all guides","Not sure which plan to choose?"],"fr":["Toutes les fonctions de la formule","Voir tous les guides","Vous hésitez entre les formules ?"],"de":["Alle Tariffunktionen","Alle Anleitungen (EN)","Unsicher, welcher Tarif passt?"],"it":["Tutte le funzioni del piano","Tutte le guide (EN)","Non sai quale piano scegliere?"],"pt":["Todas as funções do plano","Ver todos os guias (EN)","Não sabes qual plano escolher?"]};
function applyPriceCatalogue(pageCopy){
 const prices=window.VinbotPrices;if(!prices)return;
 const fmt=new Intl.NumberFormat(activeLocale,{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});
 for(const plan of pageCopy.plans){const p=prices[plan.id];if(p){plan.price=fmt.format(p.monthly/100);plan.annualPrice=fmt.format(p.annual/100);}}
}
function polishLanding(){
 const t=polishCopy[activeLocale];document.querySelectorAll('[data-polish]').forEach(e=>{e.textContent=t[Number(e.dataset.polish)]||e.textContent;});
 document.querySelectorAll('[data-guide-library]').forEach(a=>a.href='/guide/?lang='+guideLocale);
}
const visualCopy={"es":["Explora Vinbot","Ver todas las funcionalidades","Ver cómo funciona","Captura de referencia","Vista en inglés","Tu tienda, en un solo lugar","Preguntar a Vinbot","¿En qué puedo ayudarte?","Volver a las opciones"],"ca":["Explora Vinbot","Veure totes les funcionalitats","Veure com funciona","Captura de referència","Vista en anglès","La teva botiga, en un sol lloc","Pregunta a Vinbot","En què et puc ajudar?","Tornar a les opcions"],"en":["Explore Vinbot","View all features","See how it works","Reference screenshot","English preview","Your shop, in one place","Ask Vinbot","How can I help you?","Back to options"],"fr":["Explorez Vinbot","Voir toutes les fonctionnalités","Voir comment ça marche","Capture de référence","Aperçu en anglais","Votre boutique, au même endroit","Demandez à Vinbot","Comment puis-je vous aider ?","Retour aux options"],"de":["Entdecke Vinbot","Alle Funktionen ansehen","So funktioniert es","Referenzansicht","Vorschau auf Englisch","Dein Shop an einem Ort","Frag Vinbot","Wie kann ich helfen?","Zurück zu den Optionen"],"it":["Esplora Vinbot","Vedi tutte le funzionalità","Scopri come funziona","Schermata di riferimento","Anteprima in inglese","Il tuo negozio in un unico posto","Chiedi a Vinbot","Come posso aiutarti?","Torna alle opzioni"],"pt":["Explora a Vinbot","Ver todas as funcionalidades","Ver como funciona","Captura de referência","Pré-visualização em inglês","A tua loja num só lugar","Pergunta à Vinbot","Como posso ajudar?","Voltar às opções"]};
const showcaseScreens={"anuncios-ia":{"es":"/assets/Borradores%20con%20IA%20vinbot.png","ca":"/assets/Esborranys%20IA.png","en":"/assets/DRAFTS%20IA.png","fr":"/assets/BROUILLONS%20IA.png"},"bot-negociador":{"es":"/assets/BOT%20NEGOCIADOR%20IA.png","ca":"/assets/NEGOCIACI%C3%93%20IA.png","en":"/assets/NEGITIATION%20IA.png","fr":"/assets/BOT%20NEGOCIATEUR%20IA.png"},"inventario":{"es":"/assets/inventario-vinbot-demo.png","ca":"/assets/inventario-vinbot-demo-ca.png","en":"/assets/inventario-vinbot-demo-en.png","fr":"/assets/inventario-vinbot-demo-fr.png"},"republicacion-automatica":{"es":"/assets/vinbot/screenshots/02-renovaciones.png","ca":"/assets/AUTORENOVACI%C3%93%20IA.png","en":"/assets/RENEWAL%20IA.png","fr":"/assets/RENOUVELLEMENT%20IA.png"}};
function setupVisualShowcase(){
 const t=visualCopy[activeLocale];document.querySelectorAll('[data-visual]').forEach(e=>{e.textContent=t[Number(e.dataset.visual)]||e.textContent;});
 const root=document.querySelector('#feature-showcase'),catalog=document.querySelector('#full-catalog');if(!root||!catalog)return;
 const items=productContent[activeLocale].groups.flatMap((group,gi)=>group.items.map((item,ii)=>({...item,slug:featureGuideIds[gi][ii]})));
 const entries=Object.keys(showcaseScreens).map(slug=>items.find(x=>x.slug===slug)).filter(Boolean);if(!entries.length)return;
 const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
 const menu=make('div','vb-showcase-menu');menu.setAttribute('role','group');menu.setAttribute('aria-label',t[0]);
 const panel=make('div','vb-showcase-panel'),figure=make('figure','vb-showcase-figure'),img=make('img','vb-showcase-image'),cap=make('figcaption','vb-showcase-caption');
 img.loading='lazy';img.decoding='async';img.width=1100;img.height=680;figure.append(img,cap);
 const info=make('div','vb-showcase-info'),title=make('h3',''),description=make('p',''),plan=make('span','vb-showcase-plan'),link=make('a','vb-showcase-link');
 info.append(plan,title,description,link);panel.append(info,figure);const buttons=[];
 function activate(index){const item=entries[index],images=showcaseScreens[item.slug],l=images[activeLocale]?activeLocale:'en';buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));img.src=images[l];img.alt=item.title;cap.textContent=t[3]+(l!==activeLocale?' · '+t[4]:'');title.textContent=item.title;description.textContent=item.description;plan.textContent=item.plan;link.href=guideUrl(item.slug);link.dataset.featureId=item.slug;link.replaceChildren(document.createTextNode(t[2]+' '),makeIcon('arrow-right'));window.lucide?.createIcons();}
 entries.forEach((item,i)=>{const b=make('button','vb-showcase-tab');b.type='button';b.setAttribute('aria-pressed','false');const ico=make('span','vb-showcase-tab-icon');ico.append(makeIcon(item.icon));b.append(ico,make('span','',item.title));b.addEventListener('click',()=>activate(i));buttons.push(b);menu.append(b);});
 root.replaceChildren(menu,panel);root.hidden=false;catalog.open=false;
 const defaultSlug=campaignFocus==='automation'?'bot-negociador':campaignFocus==='business'?'inventario':'anuncios-ia';
 activate(Math.max(0,entries.findIndex(x=>x.slug===defaultSlug)));
 if(location.hash==='#full-catalog')catalog.open=true;
}

async function loadLanding() {
  const pageCopy = copy[activeLocale];
  applyPriceCatalogue(pageCopy);
  applyCopy(pageCopy);
  polishLanding();
  storefrontText();
  document.querySelectorAll('[data-conversion]').forEach(e=>{e.textContent=conversionCopy[activeLocale][e.dataset.conversion]||e.textContent;});
  document.querySelectorAll('[data-affiliate-link]').forEach(a=>{a.textContent=({"es":"Afiliados","ca":"Afiliats","en":"Affiliates","fr":"Affiliation","de":"Partnerprogramm","it":"Affiliati","pt":"Afiliados"})[activeLocale]||'Afiliados';a.href='/afiliados/?lang='+activeLocale;});
  renderStorefrontReviews();
  renderProductFeatures();
  document.querySelectorAll('[data-growth]').forEach(e=>{e.textContent=growthCopy[activeLocale][e.dataset.growth]||e.textContent;});
  setupCampaignLanding();
  setUpPresentation();
  renderLanguageSwitchers(pageCopy);
  setUpMenu(pageCopy);
  setupPlanMatch(pageCopy);
  if(location.hash==='#plan-match'){const matcher=document.getElementById('plan-match');if(matcher)matcher.open=true;}
  setUpBillingToggle(pageCopy);
  renderPricing(pageCopy);
  renderComparison(pageCopy);
  renderFaq(pageCopy);

  try {
    window.localStorage.setItem('vinbot-locale', activeLocale);
  } catch {}
  window.lucide?.createIcons();
}

loadLanding();
