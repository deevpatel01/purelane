/* Crossfades the fixed ambient background (snippets/purelane-scene-bg.liquid) between
   4 depths as the visitor scrolls past sections carrying data-scene="1..4".
   Mirrors the prototype's deterministic "furthest zone reached" logic. */
(function () {
  var stage = document.getElementById('pl-scenebg');
  if (!stage) return;

  var layers = Array.prototype.slice.call(stage.querySelectorAll('.pl-scenebg__l'));
  var current = 1;

  function setDepth(n) {
    if (n === current) return;
    current = n;
    layers.forEach(function (l, i) { l.classList.toggle('is-on', i + 1 === n); });
    stage.setAttribute('data-depth', String(n));
  }

  function pickDepth() {
    var zones = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
    if (!zones.length) return;
    var focus = window.scrollY + window.innerHeight * 0.5;
    var n = 1;
    zones.forEach(function (z) {
      var top = 0, el = z;
      while (el) { top += el.offsetTop; el = el.offsetParent; }
      if (top <= focus) n = parseInt(z.getAttribute('data-scene'), 10) || n;
    });
    setDepth(n);
  }

  var raf = null;
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; pickDepth(); });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  document.addEventListener('shopify:section:load', onScroll);
  document.addEventListener('shopify:section:reorder', onScroll);
  document.addEventListener('shopify:section:unload', onScroll);
  pickDepth();
})();
