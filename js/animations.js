(function () {
  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  var selectors = [
    '.section-label',
    '.manifesto__headline',
    '.sobre__p',
    '.carrossel',
    '.realizacoes__role',
    '.accordion__item',
    '.part-item',
    '.galeria__card',
    '.doacoes__card',
    '.social-link',
    '.dobradinha__text h2',
    '.dobradinha__foto-wrap',
    '.stat',
  ];

  document.querySelectorAll(selectors.join(',')).forEach(function (el) {
    el.classList.add('anim-ready');
    observer.observe(el);
  });
})();
