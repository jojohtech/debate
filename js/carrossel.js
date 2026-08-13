(function () {
  function initCarrossel(id) {
    var track     = document.getElementById(id + '-track');
    var dotsWrap  = document.getElementById(id + '-dots');
    var prevBtn   = document.getElementById(id + '-prev');
    var nextBtn   = document.getElementById(id + '-next');
    if (!track) return;

    var slides  = track.querySelectorAll('.carrossel__slide');
    var total   = slides.length;
    var current = 0;
    var timer   = null;

    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'carrossel__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', function () { goTo(i); });
      dotsWrap.appendChild(dot);
    });

    function goTo(n) {
      current = (n + total) % total;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dotsWrap.querySelectorAll('.carrossel__dot').forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    function startAuto() {
      timer = setInterval(function () { goTo(current + 1); }, 5000);
    }

    function stopAuto() {
      clearInterval(timer);
    }

    prevBtn.addEventListener('click', function () { stopAuto(); goTo(current - 1); startAuto(); });
    nextBtn.addEventListener('click', function () { stopAuto(); goTo(current + 1); startAuto(); });

    var wrap = track.closest('.carrossel');
    if (wrap) {
      wrap.addEventListener('mouseenter', stopAuto);
      wrap.addEventListener('mouseleave', startAuto);
    }

    startAuto();
  }

  initCarrossel('carrossel-trajetoria');
})();
