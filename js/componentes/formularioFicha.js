/* Janela para criar ou editar uma ficha.
   PROVISÓRIO na criação: o assistente em 5 etapas vem na próxima etapa do projeto. */
BL.formularioFicha = (function () {
  const el = BL.el;

  function abrir(ficha) {
    return new Promise(function (resolve) {
      const edicao = !!ficha;
      const d = ficha || {};

      const nome = el('input', { type: 'text', id: 'ff-nome', maxlength: '60', autocomplete: 'off', value: d.nome || '' });
      const erroNome = el('span', { class: 'erro-campo', hidden: true });
      const apelido = el('input', { type: 'text', id: 'ff-apelido', maxlength: '60', autocomplete: 'off', value: d.apelido || '' });
      const nivel = el('input', { type: 'number', id: 'ff-nivel', min: '1', max: String(BL.progressao.nivelMaximo), value: String(d.nivel || 1) });
      const erroNivel = el('span', { class: 'erro-campo', hidden: true });

      const selClasse = el('select', { id: 'ff-classe' },
        el('option', { value: '', text: 'Selecione' }),
        BL.classes.map(function (c) { return el('option', { value: c.id, text: c.nome }); })
      );
      const selSub = el('select', { id: 'ff-sub' });
      const selOrigem = el('select', { id: 'ff-origem' },
        el('option', { value: '', text: 'Nenhuma' }),
        BL.origens.map(function (o) { return el('option', { value: o.id, text: o.nome }); })
      );

      selClasse.value = d.classeId || '';
      selOrigem.value = d.origemId || '';

      function atualizarSubclasses(valorAtual) {
        selSub.replaceChildren();
        if (!selClasse.value) {
          selSub.append(el('option', { value: '', text: 'Escolha uma classe primeiro' }));
          selSub.disabled = true;
          return;
        }
        const lista = BL.subclasses.filter(function (s) { return s.classeId === selClasse.value; });
        if (!lista.length) {
          selSub.append(el('option', { value: '', text: 'Nenhuma subclasse cadastrada ainda' }));
          selSub.disabled = true;
          return;
        }
        selSub.disabled = false;
        selSub.append(el('option', { value: '', text: 'Sem subclasse' }));
        lista.forEach(function (s) { selSub.append(el('option', { value: s.id, text: s.nome })); });
        selSub.value = valorAtual || '';
      }
      atualizarSubclasses(d.subclasseId);
      selClasse.addEventListener('change', function () { atualizarSubclasses(''); });

      const cancelar = el('button', { class: 'btn', type: 'button', text: 'Cancelar' });
      const enviar = el('button', { class: 'btn btn-azul', type: 'submit', text: edicao ? 'Salvar alterações' : 'Criar ficha' });

      const form = el('form', { novalidate: true },
        el('div', { class: 'modal-corpo' },
          edicao ? null : el('div', { class: 'aviso-prov', text: 'Criação rápida provisória. O assistente completo em 5 etapas chega na próxima etapa do projeto.' }),
          el('div', { class: 'campo' }, el('label', { for: 'ff-nome', text: 'Nome do personagem' }), nome, erroNome),
          el('div', { class: 'campo' }, el('label', { for: 'ff-apelido', text: 'Apelido (opcional)' }), apelido),
          el('div', { class: 'duas' },
            el('div', { class: 'campo' }, el('label', { for: 'ff-classe', text: 'Classe' }), selClasse),
            el('div', { class: 'campo' }, el('label', { for: 'ff-nivel', text: 'Nível' }), nivel, erroNivel)
          ),
          el('div', { class: 'campo' }, el('label', { for: 'ff-sub', text: 'Subclasse' }), selSub),
          el('div', { class: 'campo' }, el('label', { for: 'ff-origem', text: 'Origem' }), selOrigem)
        ),
        el('div', { class: 'modal-rodape' }, cancelar, enviar)
      );

      const m = BL.modal.abrir({ titulo: edicao ? 'Editar ficha' : 'Nova ficha', conteudo: form });
      m.aoFechar(function () { resolve(null); });
      cancelar.addEventListener('click', function () { m.fechar(); });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        let ok = true;
        const n = nome.value.trim();
        const nv = parseInt(nivel.value, 10);
        if (!n) { erroNome.textContent = 'Informe o nome do personagem.'; erroNome.hidden = false; ok = false; } else { erroNome.hidden = true; }
        if (!(nv >= 1 && nv <= BL.progressao.nivelMaximo)) {
          erroNivel.textContent = 'De 1 a ' + BL.progressao.nivelMaximo + '.';
          erroNivel.hidden = false; ok = false;
        } else { erroNivel.hidden = true; }
        if (!ok) return;
        resolve({
          nome: n,
          apelido: apelido.value.trim(),
          nivel: nv,
          classeId: selClasse.value || null,
          subclasseId: selSub.value || null,
          origemId: selOrigem.value || null
        });
        m.fechar();
      });
    });
  }

  return { abrir: abrir };
})();
