// Anonymous reading counts: which page, how the reader arrived, how long it was
// open and in use, and how far down it was read. No cookies, nothing stored in
// the browser, and no identifier for the reader: the id below names one view of
// one page and is forgotten when the page closes. Browsers that ask not to be
// tracked are left out.
(function () {
  if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1' || !navigator.sendBeacon) return;
  var IDLE = 60000; // stop the clock after a minute without scrolling, typing, or moving
  var id, secs, depth, out, active, sent;

  function send(data) { navigator.sendBeacon('/flow', JSON.stringify(data)); }

  function measure() {
    var h = document.documentElement.scrollHeight;
    depth = Math.max(depth, Math.min(100, Math.round(100 * (window.scrollY + window.innerHeight) / h)));
  }

  function start(back) {
    var from, source;
    try {
      var r = new URL(document.referrer);
      if (r.host === location.host) from = r.pathname; else source = r.hostname;
    } catch (e) { /* no referrer */ }
    id = Array.from(crypto.getRandomValues(new Uint8Array(8)), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    secs = 0; depth = 0; out = undefined; sent = ''; active = Date.now();
    send({ type: 'view', id: id, path: location.pathname, from: from, source: source, back: back });
    measure();
  }

  function end() {
    if (!id) return;
    var data = JSON.stringify({ type: 'end', id: id, secs: secs, depth: depth, out: out });
    if (data !== sent) navigator.sendBeacon('/flow', data);
    sent = data;
  }

  function begin() {
    var nav = performance.getEntriesByType('navigation')[0];
    var type = nav ? nav.type : 'navigate';
    if (type === 'reload') return; // the same reader refreshing is not a new view
    start(type === 'back_forward');
  }

  function whenVisible() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', whenVisible);
    begin();
  }

  setInterval(function () {
    if (id && document.visibilityState === 'visible' && Date.now() - active < IDLE) secs += 1;
  }, 1000);
  ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach(function (name) {
    addEventListener(name, function () { active = Date.now(); if (id && name === 'scroll') measure(); }, { passive: true });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="http"]');
    if (id && a && a.host !== location.host) { out = a.hostname; end(); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') end(); else active = Date.now();
  });
  addEventListener('pagehide', end);
  addEventListener('pageshow', function (e) { if (e.persisted) start(true); });

  if (document.visibilityState === 'visible') begin();
  else document.addEventListener('visibilitychange', whenVisible);
})();
