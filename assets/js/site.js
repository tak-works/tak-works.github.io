(() => {
  const STORAGE_KEY = 'takworks-lang';
  const PAGE_TITLES = {
    studio: {
      en: 'Tak-Works — Independent Software Craft Studio',
      ja: 'Tak-Works — インディーソフトウェア・クラフトスタジオ'
    },
    reseat: {
      en: 'ReSeat — Restore Scattered Windows in One Click | Tak-Works',
      ja: 'ReSeat — 散らかったウィンドウを一瞬で定位置へ | Tak-Works'
    },
    privacy: {
      en: 'Privacy Policy — ReSeat | Tak-Works',
      ja: 'プライバシーポリシー — ReSeat | Tak-Works'
    },
    legal: {
      en: 'Commercial Disclosure — ReSeat | Tak-Works',
      ja: '特定商取引法に基づく表記 — ReSeat | Tak-Works'
    }
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ja') return saved;
    } catch {
      // Ignore storage errors in restricted contexts
    }
    const navLang = (navigator.language || 'en').toLowerCase();
    return navLang.startsWith('ja') ? 'ja' : 'en';
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;

    const pageKey = document.body.dataset.page;
    if (pageKey && PAGE_TITLES[pageKey]) {
      document.title = PAGE_TITLES[pageKey][lang];
    }

    document.querySelectorAll('[data-lang]').forEach((el) => {
      el.hidden = el.dataset.lang !== lang;
    });

    document.querySelectorAll('.lang-btn[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }

  function setupLanguageSwitcher() {
    applyLang(getInitialLang());

    document.querySelectorAll('.lang-btn[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.dataset.setLang);
      });
    });
  }

  function setupPurchaseDialog() {
    const dialog = document.getElementById('purchase-dialog');
    if (!dialog) return;

    document.querySelectorAll('[data-open-purchase]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        }
      });
    });

    document.querySelectorAll('[data-close-dialog]').forEach((closer) => {
      closer.addEventListener('click', () => {
        dialog.close();
      });
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupLanguageSwitcher();
    setupPurchaseDialog();
  });
})();
