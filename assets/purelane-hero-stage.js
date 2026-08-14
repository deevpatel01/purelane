/* Autoplaying 1/2/3-product hero stage. Mirrors the prototype: dots navigation,
   pause on hover, pause when off-screen, pause under prefers-reduced-motion,
   re-initializes any stage a Theme Editor section reload adds to the page. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initStage(stage) {
    if (stage.dataset.plInit) return;
    stage.dataset.plInit = 'true';

    var slides = Array.prototype.slice.call(stage.querySelectorAll('.pl-hslide'));
    var dotWrap = stage.parentElement.querySelector('.pl-hdots');
    var dots = dotWrap ? Array.prototype.slice.call(dotWrap.querySelectorAll('button')) : [];
    if (slides.length < 2) return;

    var i = 0, timer = null;

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) { s.classList.toggle('is-on', idx === i); });
      dots.forEach(function (d, idx) { d.classList.toggle('is-on', idx === i); });
    }
    function play() { if (!timer && !reduce) timer = setInterval(function () { go(i + 1); }, 3800); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { stop(); go(idx); play(); });
    });
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', play);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? play() : stop(); });
      }, { threshold: 0.2 }).observe(stage);
    } else {
      play();
    }
  }

  function initAll(root) {
    (root || document).querySelectorAll('.pl-hstage').forEach(initStage);
  }

  document.addEventListener('DOMContentLoaded', function () { initAll(); });
  document.addEventListener('shopify:section:load', function (e) { initAll(e.target); });
})();
