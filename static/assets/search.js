// Search page. Uses the static Pagefind index generated at build time.
// No third-party services; queries never leave the visitor's browser.
(async function () {
  var form = document.getElementById('search-form');
  var input = document.getElementById('search-input');
  var status = document.getElementById('search-status');
  var list = document.getElementById('search-results');
  if (!form || !input) return;

  var pagefind;
  try {
    pagefind = await import('/pagefind/pagefind.js');
  } catch (e) {
    status.textContent = 'Search is unavailable right now. Browse by section instead.';
    return;
  }

  function escape(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  async function run(q) {
    list.innerHTML = '';
    if (!q) { status.textContent = ''; return; }
    status.textContent = 'Searching...';
    var res = await pagefind.search(q);
    var items = await Promise.all(res.results.slice(0, 20).map(function (r) { return r.data(); }));
    status.textContent = items.length ? items.length + ' result' + (items.length === 1 ? '' : 's') + ' for "' + q + '"' : 'No results for "' + q + '".';
    items.forEach(function (item) {
      var li = document.createElement('li');
      var title = (item.meta && item.meta.title) || item.url;
      li.innerHTML = '<a href="' + escape(item.url) + '">' + escape(title) + '</a><p>' + item.excerpt + '</p>';
      list.appendChild(li);
    });
  }

  var params = new URLSearchParams(location.search);
  var initial = params.get('q') || '';
  input.value = initial;
  run(initial);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname);
    run(q);
  });
})();
