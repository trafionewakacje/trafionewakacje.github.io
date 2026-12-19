// Mobilne menu (hamburger) — wspólne dla wszystkich podstron.
// Przycisk dodaje JS, więc bez JS menu zostaje widoczne jak dotąd.
(function () {
  function init() {
    var inner = document.querySelector('.header-inner') || document.querySelector('.wrap.legal-header');
    if (!inner || inner.querySelector('.menu-toggle')) return;
    var nav = inner.querySelector('.nav');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'menu-toggle';
    btn.setAttribute('aria-label', 'Otwórz menu');
    btn.setAttribute('aria-expanded', 'false');
    if (nav) {
      if (!nav.id) nav.id = 'menu-glowne';
      btn.setAttribute('aria-controls', nav.id);
    }
    btn.innerHTML = '<span></span><span></span><span></span>';
    inner.appendChild(btn);
    inner.classList.add('menu-ready');
    function close() {
      inner.classList.remove('menu-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Otwórz menu');
    }
    btn.addEventListener('click', function () {
      var open = inner.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    });
    inner.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && inner.classList.contains('menu-open')) { close(); btn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) close();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
