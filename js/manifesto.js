(function () {
  var btn      = document.getElementById('nav-manifesto-btn');
  var overlay  = document.getElementById('manifesto-overlay');
  var closeBtn = document.getElementById('manifesto-close');
  var form     = document.getElementById('manifesto-form');
  var msg      = document.getElementById('manifesto-msg');

  if (!overlay) return;

  function open() {
    if (window.modalCoordinator) window.modalCoordinator.closeAll('manifesto-overlay');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  if (btn) btn.addEventListener('click', function (e) { e.preventDefault(); open(); });
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('visible')) close();
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll('input[required]').forEach(function (input) {
        var campo = input.closest('.manifesto-campo');
        var erro  = campo ? campo.querySelector('.manifesto-campo__erro') : null;
        if (!input.value.trim()) {
          input.classList.add('manifesto-input--erro');
          if (erro) erro.textContent = 'Campo obrigatório';
          valid = false;
        } else {
          input.classList.remove('manifesto-input--erro');
          input.classList.add('manifesto-input--ok');
          if (erro) erro.textContent = '';
        }
      });

      if (!valid) return;

      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Enviando...'; }

      setTimeout(function () {
        if (msg) msg.textContent = 'Obrigado! Você receberá o manifesto em breve.';
        form.reset();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Quero acesso antecipado'; }
      }, 700);
    });
  }
})();
