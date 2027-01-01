// Small progressive enhancements. The site works fully without JavaScript.
(function () {
  var root = document.documentElement;

  function storedTheme() {
    try { return localStorage.getItem('odwiki-theme'); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem('odwiki-theme', value); } catch (e) { /* storage unavailable */ }
  }

  var saved = storedTheme();
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      saveTheme(next);
      toggle.setAttribute('aria-label', 'Switch to ' + (next === 'dark' ? 'light' : 'dark') + ' theme');
    });
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-copy'));
      if (!target || !navigator.clipboard) return;
      navigator.clipboard.writeText(target.textContent.trim()).then(function () {
        var label = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = label; }, 1600);
      });
    });
  });

  document.querySelectorAll('.show-more').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var collapsed = document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.textContent = collapsed ? 'Show more' : 'Show less';
    });
  });
})();
