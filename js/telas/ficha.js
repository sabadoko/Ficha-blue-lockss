/* TELA 2: a ficha aberta.
   PROVISÓRIA: mostra só o cabeçalho. As abas completas chegam na Etapa 3. */
BL.telas = BL.telas || {};

BL.telas.ficha = {
  async renderizar(raiz, id) {
    const el = BL.el;
    const voltar = el('a', { class: 'voltar', href: '#/' }, BL.icone('arrow-left', 18), el('span', { text: 'Minhas Fichas' }));

    let ficha = null;
    try { ficha = await BL.fichas.obter(id); }
    catch (e) {
      raiz.replaceChildren(voltar, el('div', { class: 'vazio' }, el('h2', { text: 'Erro ao abrir a ficha' }), el('p', { text: e.message })));
      return;
    }
    if (!ficha) {
      document.title = 'Ficha não encontrada · Blue Lock TTRPG';
      raiz.replaceChildren(voltar, el('div', { class: 'vazio' },
        el('h2', { text: 'Ficha não encontrada' }),
        el('p', { text: 'Ela pode ter sido excluída ou pertencer a outro navegador.' }),
        el('a', { class: 'btn btn-azul', href: '#/', text: 'Voltar às fichas' })
      ));
      return;
    }

    document.title = (ficha.nome || 'Ficha') + ' · Blue Lock TTRPG';
    const classe = BL.buscar(BL.classes, ficha.classeId);
    const sub = BL.buscar(BL.subclasses, ficha.subclasseId);
    const origem = BL.buscar(BL.origens, ficha.origemId);
    const posicao = [classe && classe.nome, sub && sub.nome].filter(Boolean).join(' · ');

    raiz.replaceChildren(
      voltar,
      el('header', { class: 'ficha-cab' },
        BL.avatar(ficha, true),
        el('div', { class: 'principal' },
          el('h1', { class: 'nome', text: ficha.nome || 'Sem nome' }),
          ficha.apelido ? el('p', { class: 'apelido', text: ficha.apelido }) : null,
          el('p', { class: 'linha-classe' + (posicao ? '' : ' vazia'), text: posicao || 'Classe não definida' }),
          el('p', { class: 'meta' }, 'Origem: ', el('b', { text: origem ? origem.nome : '—' }))
        ),
        el('div', { class: 'nivel' }, el('span', { text: 'Nível' }), el('strong', { text: String(ficha.nivel || 1) }))
      ),
      el('div', { class: 'aviso-etapa' },
        el('strong', { text: 'A ficha completa ainda está em construção. ' }),
        'As abas de Atributos e Perícias, Combate, Habilidades, Progressão e Anotações chegam nas próximas etapas.'
      )
    );
  }
};
