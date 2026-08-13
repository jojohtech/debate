(function () {
  function formatCep(v) {
    return v.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
  }

  function setupCep(inputId, spinnerId, afterId, fields) {
    var input   = document.getElementById(inputId);
    var spinner = document.getElementById(spinnerId);
    var after   = document.getElementById(afterId);
    if (!input) return;

    input.addEventListener('input', function () {
      this.value = formatCep(this.value);
    });

    input.addEventListener('blur', function () {
      var cep = this.value.replace(/\D/g, '');
      if (cep.length !== 8) return;

      input.classList.remove('cep-ok', 'cep-erro');
      if (spinner) spinner.classList.add('loading');

      fetch('https://viacep.com.br/ws/' + cep + '/json/')
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (spinner) spinner.classList.remove('loading');
          if (d.erro) {
            input.classList.add('cep-erro');
            return;
          }
          input.classList.add('cep-ok');
          if (after) after.style.display = 'block';
          if (fields) {
            ['rua', 'bairro', 'cidade', 'uf'].forEach(function (key) {
              if (fields[key]) {
                var el = document.getElementById(fields[key]);
                if (el) el.value = d[{ rua: 'logradouro', bairro: 'bairro', cidade: 'localidade', uf: 'uf' }[key]] || '';
              }
            });
          }
        })
        .catch(function () {
          if (spinner) spinner.classList.remove('loading');
        });
    });
  }

  setupCep('cep', 'cep-spinner', 'material-apos-cep', {
    rua: 'end-rua', bairro: 'end-bairro', cidade: 'end-cidade', uf: 'end-uf'
  });

  setupCep('mn-cep', 'mn-cep-spinner', 'mn-apos-cep-fields', {
    rua: 'mn-rua', bairro: 'mn-bairro', cidade: 'mn-cidade', uf: 'mn-uf'
  });
})();
