// English is the static fallback. Keep the translation beside each text node.
(() => {
  const toggle = document.getElementById('langToggle');
  const texts = Array.from(document.querySelectorAll('[data-zh]'), element => ({
    element, en: element.textContent, zh: element.dataset.zh
  }));
  const links = document.querySelectorAll('a[data-site-link]');

  function initialLanguage() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'zh' || requested === 'en') return requested;
    try {
      if (localStorage.getItem('torsade-lang') === 'zh') return 'zh';
    } catch { /* Storage can be disabled. */ }
    return 'en';
  }

  function applyLanguage(lang) {
    const chinese = lang === 'zh';
    document.documentElement.lang = chinese ? 'zh-Hant' : 'en';
    for (const text of texts) text.element.textContent = text[lang];
    toggle.textContent = chinese ? 'EN' : '中';
    toggle.setAttribute('aria-label', chinese ? 'Switch to English' : '切換至繁體中文');
    toggle.hidden = false;
    try { localStorage.setItem('torsade-lang', lang); } catch { /* Use the links below. */ }

    // Keep links shareable and carry the language across pages without storage.
    for (const link of links) {
      const url = new URL(link.href);
      if (chinese) url.searchParams.set('lang', 'zh');
      else url.searchParams.delete('lang');
      if (url.protocol === 'file:' && url.pathname.endsWith('/')) url.pathname += 'index.html';
      link.href = url.href;
    }
  }

  applyLanguage(initialLanguage());
  toggle.addEventListener('click', () => {
    const lang = document.documentElement.lang === 'en' ? 'zh' : 'en';
    applyLanguage(lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    if (url.protocol !== 'file:') history.replaceState(history.state, '', url);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyLanguage(initialLanguage());
  });
})();
