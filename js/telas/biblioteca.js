/* TELA 1: Minhas Fichas (biblioteca pessoal) */
BL.telas = BL.telas || {};

BL.telas.biblioteca = {
  async renderizar(raiz) {
    const el = BL.el;
    const self = this;
    document.title = 'Minhas Fichas · Blue Lock TTRPG';
    raiz.replaceChildren(el('p', { class: 'carregando', text: 'Carregando fichas…' }));

    let fichas;
    try {
      fichas = await BL.fichas.listar();
    } catch (e) {
      raiz.replaceChildren(el('div', { class: 'vazio' },
        el('h2', { text: 'Não foi possível abrir suas fichas' }),
        el('p', { text: e.message }),
        el('button', { class: 'btn btn-azul', type: 'button', text: 'Tentar novamente', onclick: function () { self.renderizar(raiz); } })
      ));
      return;
    }

    async function executar(tarefa, sucesso) {
      try { await tarefa(); if (sucesso) BL.toast(sucesso); }
      catch (e) { BL.toast(e.message, 'erro'); }
      self.renderizar(raiz);
    }

    async function criar() {
      const dados = await BL.formularioFicha.abrir(null);
      if (!dados) return;
      executar(function () { return BL.fichas.salvar(BL.novaFicha(dados)); }, 'Ficha criada.');
    }

    const cabecalho = el('div', { class: 'cabecalho' },
      el('h1', { text: 'Minhas Fichas' }),
      el('p', { text: 'Gerencie seus jogadores e acompanhe sua evolução.' })
    );
    const linhas = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    linhas.setAttribute('class', 'linhas-campo');
    linhas.setAttribute('viewBox', '0 0 260 180');
    linhas.setAttribute('fill', 'none');
    linhas.setAttribute('stroke', 'currentColor');
    linhas.setAttribute('stroke-width', '1.5');
    linhas.setAttribute('aria-hidden', 'true');
    linhas.innerHTML = '<circle cx="190" cy="90" r="64"/><path d="M190 0v180"/><circle cx="190" cy="90" r="3" fill="currentColor"/>';
    cabecalho.prepend(linhas);

    if (!fichas.length) {
      raiz.replaceChildren(cabecalho, el('section', { class: 'vazio' },
        el('h2', { text: 'Você ainda não possui fichas.' }),
        el('p', { text: 'Crie seu primeiro jogador e comece sua jornada.' }),
        el('button', { class: 'btn btn-azul', type: 'button', text: 'Criar primeira ficha', onclick: criar })
      ));
      return;
    }

    const lista = el('section', { class: 'lista', 'aria-label': 'Suas fichas' });
    fichas.forEach(function (f) {
      lista.append(BL.painelPersonagem(f, {
        abrir: function () { location.hash = '#/ficha/' + encodeURIComponent(f.id); },
        editar: async function () {
          const dados = await BL.formularioFicha.abrir(f);
          if (!dados) return;
          executar(function () { return BL.fichas.salvar(Object.assign({}, f, dados, { atualizadoEm: Date.now() })); }, 'Alterações salvas.');
        },
        duplicar: function () { executar(function () { return BL.fichas.duplicar(f.id); }, 'Ficha duplicada.'); },
        excluir: async function () {
          const ok = await BL.modal.confirmar({
            titulo: 'Excluir ficha',
            texto: 'Excluir "' + (f.nome || 'Sem nome') + '"? Essa ação não pode ser desfeita.',
            rotuloConfirmar: 'Excluir', perigo: true
          });
          if (ok) executar(function () { return BL.fichas.excluir(f.id); }, 'Ficha excluída.');
        }
      }));
    });

    const nova = el('button', { class: 'nova-ficha', type: 'button', onclick: criar }, BL.icone('plus', 20), el('span', { text: 'Criar nova ficha' }));
    raiz.replaceChildren(cabecalho, lista, nova);
  }
};
