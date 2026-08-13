(function () {
  document.querySelectorAll('.part-item__header[data-target]').forEach(function (header) {
    header.addEventListener('click', function () {
      var targetId = this.dataset.target;
      var item     = document.getElementById(targetId);
      if (!item) return;

      var isOpen = item.classList.contains('open');

      document.querySelectorAll('.part-item:not(.part-item--link)').forEach(function (p) {
        p.classList.remove('open');
      });

      if (!isOpen) item.classList.add('open');
    });
  });
})();
