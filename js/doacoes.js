(function () {
  document.querySelectorAll('.valor').forEach(function (v) {
    v.addEventListener('click', function () {
      document.querySelectorAll('.valor').forEach(function (x) {
        x.classList.remove('selected');
      });
      this.classList.add('selected');
    });
  });
})();
