(function () {
  var overlay = document.getElementById('popup-overlay');
  var closeBtn = document.getElementById('popup-close');
  var iframe   = document.getElementById('popup-iframe');

  if (!overlay) return;

  function open() {
    if (window.modalCoordinator) window.modalCoordinator.closeAll('popup-overlay');
    if (iframe) iframe.src = iframe.dataset.src || '';
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
    if (iframe) setTimeout(function () { iframe.src = ''; }, 300);
  }

  document.querySelectorAll('[data-popup="video"]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); open(); });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('visible')) close();
  });
})();
