/* Janelas (modal) e confirmação */
BL.modal = (function () {
  const el = BL.el;

  function abrir(opcoes) {
    const anterior = document.activeElement;
    let fechado = false;
    let aoFechar = null;

    const botaoX = el('button', { class: 'icone-btn', type: 'button', 'aria-label': 'Fechar', onclick: function () { fechar(); } }, BL.icone('x'));
    const caixa = el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': opcoes.titulo },
      el('div', { class: 'modal-cab' }, el('h2', { text: opcoes.titulo }), botaoX),
      opcoes.conteudo
    );
    const fundo = el('div', { class: 'modal-fundo' }, caixa);
    fundo.addEventListener('mousedown', function (e) { if (e.target === fundo) fechar(); });

    function tecla(e) {
      if (e.key === 'Escape') { e.preventDefault(); fechar(); return; }
      if (e.key !== 'Tab') return;
      const itens = Array.prototype.slice.call(caixa.querySelectorAll('button, input, select, textarea, [href]')).filter(function (x) { return !x.disabled; });
      if (!itens.length) return;
      const primeiro = itens[0], ultimo = itens[itens.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    }

    function fechar() {
      if (fechado) return;
      fechado = true;
      document.removeEventListener('keydown', tecla);
      fundo.remove();
      document.body.classList.remove('modal-aberto');
      if (anterior && anterior.focus) anterior.focus();
      if (aoFechar) aoFechar();
    }

    document.addEventListener('keydown', tecla);
    document.body.classList.add('modal-aberto');
    document.body.append(fundo);
    const foco = caixa.querySelector('input, select, textarea') || caixa.querySelector('.modal-rodape button') || botaoX;
    foco.focus();

    return { fechar: fechar, aoFechar: function (fn) { aoFechar = fn; } };
  }

  function confirmar(opcoes) {
    return new Promise(function (resolve) {
      const cancelar = el('button', { class: 'btn', type: 'button', text: 'Cancelar' });
      const ok = el('button', { class: 'btn ' + (opcoes.perigo ? 'btn-perigo' : 'btn-azul'), type: 'button', text: opcoes.rotuloConfirmar || 'Confirmar' });
      const conteudo = el('div', {},
        el('div', { class: 'modal-corpo' }, el('p', { text: opcoes.texto })),
        el('div', { class: 'modal-rodape' }, cancelar, ok)
      );
      const m = abrir({ titulo: opcoes.titulo, conteudo: conteudo });
      m.aoFechar(function () { resolve(false); });
      cancelar.addEventListener('click', function () { m.fechar(); });
      ok.addEventListener('click', function () { resolve(true); m.fechar(); });
    });
  }

  return { abrir: abrir, confirmar: confirmar };
})();
