(function () {
  var config = window.FORMS_CONFIG || {};

  function setError(el, msg) {
    if (el) el.textContent = msg;
  }

  function validateForm(form) {
    var valid = true;

    form.querySelectorAll('input[required]').forEach(function (input) {
      var group = input.closest('.form__group, .lgpd');
      var erro  = group ? group.querySelector('.form__erro') : null;

      if (input.type === 'checkbox') {
        if (!input.checked) {
          var lgpdErro = form.querySelector('[data-lgpd]');
          setError(lgpdErro, 'É necessário aceitar os termos');
          valid = false;
        } else {
          var lgpdErro2 = form.querySelector('[data-lgpd]');
          setError(lgpdErro2, '');
        }
      } else {
        if (!input.value.trim()) {
          setError(erro, 'Campo obrigatório');
          input.style.borderColor = '#f44336';
          valid = false;
        } else {
          setError(erro, '');
          input.style.borderColor = '';
        }
      }
    });

    // Validate checkbox group "ajuda" (volunteer form)
    var ajudaBoxes = form.querySelectorAll('input[name="ajuda"]');
    if (ajudaBoxes.length) {
      var anyChecked = Array.prototype.some.call(ajudaBoxes, function (cb) { return cb.checked; });
      var ajudaErro = form.querySelector('[data-ajuda]');
      if (!anyChecked) {
        setError(ajudaErro, 'Selecione ao menos uma opção');
        valid = false;
      } else {
        setError(ajudaErro, '');
      }
    }

    return valid;
  }

  document.querySelectorAll('.form[data-form]').forEach(function (form) {
    var submitBtn = form.querySelector('[type="submit"]');
    var origLabel = submitBtn ? submitBtn.textContent : '';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(this)) return;

      var msg = this.querySelector('.form__msg');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Enviando...'; }

      var data = {};
      new FormData(this).forEach(function (v, k) {
        if (data[k]) {
          data[k] = [].concat(data[k], v);
        } else {
          data[k] = v;
        }
      });

      var webhook = (config[form.dataset.form] || {}).webhook;

      function onSuccess() {
        if (msg) msg.textContent = 'Recebido! Entraremos em contato em breve.';
        form.reset();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
      }

      function onError() {
        if (msg) msg.textContent = 'Erro ao enviar. Tente novamente.';
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
      }

      if (webhook) {
        fetch(webhook, {
          method: 'POST',
          body: JSON.stringify(data),
          headers: { 'Content-Type': 'application/json' }
        }).then(onSuccess).catch(onError);
      } else {
        setTimeout(onSuccess, 600);
      }
    });
  });
})();
