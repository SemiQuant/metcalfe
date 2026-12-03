// Header behavior shared by every page: mark the current page and toggle the mobile menu.
(function () {
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.ml-nav a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  var btn = document.querySelector('.ml-menu-btn');
  var nav = document.getElementById('ml-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('ml-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('ml-open')) {
      nav.classList.remove('ml-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();
