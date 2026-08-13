(function () {
  document.querySelectorAll('.accordion__item .accordion__header').forEach(function (header) {
    header.addEventListener('click', function () {
      var item   = this.closest('.accordion__item');
      var isOpen = item.classList.contains('open');

      document.querySelectorAll('.accordion__item').forEach(function (i) {
        i.classList.remove('open');
      });

      if (!isOpen) item.classList.add('open');
    });
  });
})();
