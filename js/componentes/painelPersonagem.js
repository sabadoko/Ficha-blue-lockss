/* Painel horizontal de um personagem, usado na biblioteca. */
BL.painelPersonagem = function (ficha, acoes) {
  const el = BL.el;
  const classe = BL.buscar(BL.classes, ficha.classeId);
  const sub = BL.buscar(BL.subclasses, ficha.subclasseId);
  const origem = BL.buscar(BL.origens, ficha.origemId);

  const posicao = [classe && classe.nome, sub && sub.nome].filter(Boolean).join(' · ');

  /* Barra de recurso. Máximo vazio = regra ainda não definida. */
  function recurso(rotulo, valor, classeExtra) {
    const definido = valor && valor.max !== null && valor.max !== undefined && valor.max > 0;
    const atual = definido && valor.atual !== null && valor.atual !== undefined ? valor.atual : 0;
    const pct = definido ? Math.max(0, Math.min(100, atual / valor.max * 100)) : 0;
    const texto = definido ? atual + '/' + valor.max : '—';
    return el('div', { class: 'recurso ' + classeExtra },
      el('div', { class: 'recurso-topo' }, el('span', { text: rotulo }), el('b', { text: texto })),
      el('div', { class: 'trilho' }, el('i', { style: 'width:' + pct + '%' }))
    );
  }

  const nomesArmas = (ficha.armas || []).map(function (a) {
    const achada = BL.buscar(BL.armas, a);
    return achada ? achada.nome : String(a);
  });

  /* Menu de três pontos */
  const botaoMenu = el('button', { class: 'icone-btn', type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-label': 'Mais ações de ' + (ficha.nome || 'personagem') }, BL.icone('ellipsis-vertical'));
  const lista = el('div', { class: 'menu', role: 'menu', hidden: true });
  const wrap = el('div', { class: 'menu-wrap' }, botaoMenu, lista);

  function fora(e) { if (!wrap.contains(e.target)) fecharMenu(); }
  function teclaMenu(e) { if (e.key === 'Escape') { fecharMenu(); botaoMenu.focus(); } }
  function fecharMenu() {
    lista.hidden = true;
    botaoMenu.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', fora);
    document.removeEventListener('keydown', teclaMenu);
  }
  function abrirMenu() {
    lista.hidden = false;
    botaoMenu.setAttribute('aria-expanded', 'true');
    setTimeout(function () { document.addEventListener('click', fora); }, 0);
    document.addEventListener('keydown', teclaMenu);
  }
  botaoMenu.addEventListener('click', function () { if (lista.hidden) abrirMenu(); else fecharMenu(); });

  [
    { rotulo: 'Editar', icone: 'pencil', acao: acoes.editar },
    { rotulo: 'Duplicar', icone: 'copy', acao: acoes.duplicar },
    { rotulo: 'Compartilhar', icone: 'share-2', desabilitado: true, nota: 'em breve' },
    { rotulo: 'Excluir', icone: 'trash-2', acao: acoes.excluir, perigo: true }
  ].forEach(function (item) {
    lista.append(el('button', {
      class: 'menu-item' + (item.perigo ? ' perigo' : ''), type: 'button', role: 'menuitem',
      disabled: item.desabilitado || null,
      onclick: function () { fecharMenu(); if (item.acao) item.acao(); }
    }, BL.icone(item.icone, 16), el('span', { text: item.rotulo }), item.nota ? el('small', { text: item.nota }) : null));
  });

  return el('article', { class: 'painel', 'aria-label': 'Ficha de ' + (ficha.nome || 'personagem sem nome') },
    el('div', { class: 'foto' }, BL.avatar(ficha)),
    el('div', { class: 'principal' },
      el('h2', { class: 'nome', text: ficha.nome || 'Sem nome' }),
      ficha.apelido ? el('p', { class: 'apelido', text: ficha.apelido }) : null,
      el('p', { class: 'linha-classe' + (posicao ? '' : ' vazia'), text: posicao || 'Classe não definida' }),
      el('p', { class: 'meta' }, 'Origem: ', el('b', { text: origem ? origem.nome : '—' }))
    ),
    el('div', { class: 'nivel' }, el('span', { text: 'Nível' }), el('strong', { text: String(ficha.nivel || 1) })),
    el('div', { class: 'recursos' },
      el('p', { class: 'meta', style: 'margin:0' }, nomesArmas.length > 1 ? 'Armas: ' : 'Arma: ', el('b', { text: nomesArmas.length ? nomesArmas.join(', ') : 'nenhuma equipada' })),
      recurso('Integridade', ficha.integridade, 'integridade'),
      recurso('Estamina', ficha.estamina, 'estamina')
    ),
    el('div', { class: 'acoes' },
      el('button', { class: 'btn btn-azul', type: 'button', text: 'Abrir ficha', onclick: acoes.abrir }),
      wrap
    )
  );
};
