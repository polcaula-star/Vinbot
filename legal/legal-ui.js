(() => {
  const copy = {
    es: {
      eyebrow: 'TRANSPARENCIA Y CONFIANZA',
      home: 'Inicio',
      footer: 'Servicio independiente; no afiliado ni respaldado por Vinted.',
      nav: 'Secciones legales',
    },
    ca: {
      eyebrow: 'TRANSPARÈNCIA I CONFIANÇA',
      home: 'Inici',
      footer: 'Servei independent; no afiliat ni avalat per Vinted.',
      nav: 'Seccions legals',
    },
    en: {
      eyebrow: 'TRANSPARENCY AND TRUST',
      home: 'Home',
      footer: 'Independent service; not affiliated with or endorsed by Vinted.',
      nav: 'Legal sections',
    },
    fr: {
      eyebrow: 'TRANSPARENCE ET CONFIANCE',
      home: 'Accueil',
      footer: 'Service indépendant, sans affiliation ni approbation de Vinted.',
      nav: 'Rubriques juridiques',
    },
  };
  const locale = copy[document.documentElement.lang] ? document.documentElement.lang : 'es';
  const strings = copy[locale];

  document.querySelector('#legal-eyebrow').textContent = strings.eyebrow;
  document.querySelector('#legal-home-label').textContent = strings.home;
  document.querySelector('#legal-footer-brand').textContent = 'Vinbot';
  document.querySelector('#legal-footer-note').textContent = strings.footer;
  document.querySelector('#legal-nav').setAttribute('aria-label', strings.nav);

  document.querySelectorAll('.legal-home-link, .legal-footer a').forEach(link => {
    link.href = `/?lang=${locale}`;
  });
})();
