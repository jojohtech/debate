(function () {
  var overlays = ['popup-overlay', 'manifesto-overlay'];

  function closeAll(except) {
    overlays.forEach(function (id) {
      if (id === except) return;
      var el = document.getElementById(id);
      if (el) el.classList.remove('visible');
    });
    if (!except) document.body.style.overflow = '';
  }

  window.modalCoordinator = { closeAll: closeAll };
})();
