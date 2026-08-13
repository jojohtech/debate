(function () {
  var fotos     = window.GALERIA_FOTOS || [];
  var grid      = document.getElementById('galeria-grid');
  var lightbox  = document.getElementById('galeria-lightbox');
  var lbImg     = document.getElementById('galeria-lb-img');
  var lbCaption = document.getElementById('galeria-lb-caption');
  var lbClose   = document.getElementById('galeria-lb-close');
  var lbPrev    = document.getElementById('galeria-lb-prev');
  var lbNext    = document.getElementById('galeria-lb-next');
  var current   = 0;

  if (!grid) return;

  if (!fotos.length) {
    grid.innerHTML = '<p class="galeria__empty">Em breve — galeria de fotos.</p>';
    return;
  }

  fotos.forEach(function (foto, i) {
    var card = document.createElement('div');
    card.className = 'galeria__card';
    card.innerHTML =
      '<img class="galeria__img" src="' + foto.src + '" alt="' + (foto.caption || '') + '" loading="lazy">' +
      '<div class="galeria__caption"><p>' + (foto.caption || '') + '</p></div>';
    card.addEventListener('click', function () { openLb(i); });
    grid.appendChild(card);
  });

  function openLb(i) {
    current = i;
    lbImg.src = fotos[i].src;
    lbImg.alt = fotos[i].caption || '';
    lbCaption.textContent = fotos[i].caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
  if (lbPrev) lbPrev.addEventListener('click', function () { openLb((current - 1 + fotos.length) % fotos.length); });
  if (lbNext) lbNext.addEventListener('click', function () { openLb((current + 1) % fotos.length); });

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
    if (e.key === 'ArrowRight' && lbNext) lbNext.click();
  });
})();
