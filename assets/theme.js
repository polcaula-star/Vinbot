/* Appearance preference is local to this browser and never sent to a server. */
(() => {
  const key = 'vinbot-appearance-v1';
  const root = document.documentElement;
  const preference = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const read = () => { try { const v = localStorage.getItem(key); return v === 'dark' || v === 'light' ? v : null; } catch { return null; } };
  let saved = read();
  const preferred = () => preference?.matches ? 'dark' : 'light';
  const labels = {
    es:['Activar modo nocturno','Activar modo claro','Modo nocturno'], ca:['Activa el mode nocturn','Activa el mode clar','Mode nocturn'],
    en:['Switch to dark mode','Switch to light mode','Dark mode'], fr:['Activer le mode sombre','Activer le mode clair','Mode sombre'],
    de:['Dunkelmodus aktivieren','Hellmodus aktivieren','Dunkelmodus'], it:['Attiva la modalità scura','Attiva la modalità chiara','Modalità scura'],
    pt:['Ativar modo escuro','Ativar modo claro','Modo escuro']
  };
  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const lang = root.lang.split('-')[0];
      const text = (labels[lang] || labels.es)[theme === 'dark' ? 1 : 0];
      button.setAttribute('aria-label', (labels[lang] || labels.es)[2]);
      button.setAttribute('title', text);
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1528' : (meta.dataset.lightColor || '#102b55'));
  }
  root.dataset.theme = saved || preferred();
  document.addEventListener('DOMContentLoaded', () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.dataset.lightColor = meta.getAttribute('content') || '#102b55';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(key, saved); } catch {}
        apply(saved);
      });
    });
    apply(saved || preferred());
  });
  preference?.addEventListener?.('change', () => { if (!saved) apply(preferred()); });
  window.addEventListener('storage', event => { if (event.key === key) { saved = read(); apply(saved || preferred()); } });
})();
