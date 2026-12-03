(function () {
  var STORAGE_THEME = 'ai_dev_tiktok_theme';
  var STORAGE_CHECKLIST = 'ai_dev_tiktok_checklist_v1';
  var DEFAULT_BASE = 'https://opalloffc.github.io/ai-developer-tiktok';

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    var toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      toggle.textContent = next === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }

  function initTheme() {
    var saved = '';
    try {
      saved = localStorage.getItem(STORAGE_THEME) || '';
    } catch (_) {
      saved = '';
    }
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));

    var toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_THEME, next);
        } catch (_) {
          /* ignore storage restrictions */
        }
      });
    }
  }

  function initMobileMenu() {
    var btn = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!btn || !drawer) return;

    function setOpen(open) {
      drawer.setAttribute('data-open', open ? 'true' : 'false');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', function () {
      var isOpen = drawer.getAttribute('data-open') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.getAttribute('data-open') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function normalizeBaseUrl(raw) {
    var val = String(raw || '').trim().replace(/\/+$/, '');
    if (!val) return DEFAULT_BASE;
    return val;
  }

  function detectBaseUrl() {
    var proto = window.location.protocol;
    if (proto === 'http:' || proto === 'https:') {
      var path = window.location.pathname.replace(/\/(index\.html|terms\.html|privacy\.html|callback\.html)?$/, '');
      path = path.replace(/\/(terms|privacy|tiktok\/callback)\/?$/, '');
      return (window.location.origin + path).replace(/\/+$/, '');
    }
    return DEFAULT_BASE;
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        onDone(true);
      }).catch(function () {
        onDone(false);
      });
      return;
    }
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'absolute';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      onDone(ok);
    } catch (_) {
      onDone(false);
    }
  }

  function initPortalUrlHelper() {
    var baseInput = document.getElementById('portal-base-url');
    if (!baseInput) return;

    baseInput.value = detectBaseUrl();
    var feedback = document.getElementById('copy-feedback');

    function updateUrls() {
      var base = normalizeBaseUrl(baseInput.value);
      var map = {
        website: base + '/',
        terms: base + '/terms.html',
        privacy: base + '/privacy.html',
        desktopRedirect: 'http://127.0.0.1:43821/tiktok/callback',
        webRedirect: base + '/callback.html'
      };

      Object.keys(map).forEach(function (key) {
        var el = document.querySelector('[data-url-target="' + key + '"]');
        if (el) el.textContent = map[key];
      });
    }

    updateUrls();
    baseInput.addEventListener('input', updateUrls);

    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetKey = btn.getAttribute('data-copy-target');
        var el = document.querySelector('[data-url-target="' + targetKey + '"]');
        if (!el) return;
        var val = el.textContent || '';
        copyText(val, function (ok) {
          if (feedback) {
            feedback.textContent = ok
              ? 'Copied to clipboard: ' + val
              : 'Copy failed. Select and copy the URL manually.';
          }
        });
      });
    });
  }

  function initChecklist() {
    var boxes = document.querySelectorAll('[data-check-id]');
    if (!boxes.length) return;

    var state = {};
    try {
      state = JSON.parse(localStorage.getItem(STORAGE_CHECKLIST) || '{}') || {};
    } catch (_) {
      state = {};
    }

    boxes.forEach(function (box) {
      var id = box.getAttribute('data-check-id');
      if (id && state[id]) {
        box.checked = true;
      }
      box.addEventListener('change', function () {
        if (!id) return;
        state[id] = box.checked;
        try {
          localStorage.setItem(STORAGE_CHECKLIST, JSON.stringify(state));
        } catch (_) {
          /* ignore */
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMobileMenu();
    initPortalUrlHelper();
    initChecklist();
  });
})();
