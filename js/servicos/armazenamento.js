/* SERVIÇO DE FICHAS.
   Hoje guarda no navegador (localStorage). Todas as funções são "async" de
   propósito: na etapa do Supabase, só este arquivo será trocado e o resto do
   site continua igual. */
BL.fichas = (function () {
  const CHAVE = 'bluelock-fichas-v1';

  function ler() {
    let texto;
    try { texto = localStorage.getItem(CHAVE); }
    catch (e) { throw new Error('O navegador bloqueou o acesso às fichas salvas.'); }
    if (!texto) return [];
    try {
      const lista = JSON.parse(texto);
      if (!Array.isArray(lista)) throw new Error();
      return lista;
    } catch (e) {
      throw new Error('Os dados salvos neste navegador estão ilegíveis.');
    }
  }

  function gravar(lista) {
    try { localStorage.setItem(CHAVE, JSON.stringify(lista)); }
    catch (e) { throw new Error('Não foi possível salvar. O armazenamento do navegador pode estar cheio ou bloqueado.'); }
  }

  return {
    async listar() {
      return ler().sort(function (a, b) { return (a.criadoEm || 0) - (b.criadoEm || 0); });
    },
    async obter(id) {
      return ler().find(function (f) { return f.id === id; }) || null;
    },
    async salvar(ficha) {
      const lista = ler();
      const i = lista.findIndex(function (f) { return f.id === ficha.id; });
      if (i >= 0) lista[i] = ficha; else lista.push(ficha);
      gravar(lista);
      return ficha;
    },
    async duplicar(id) {
      const lista = ler();
      const original = lista.find(function (f) { return f.id === id; });
      if (!original) throw new Error('Ficha não encontrada.');
      const copia = JSON.parse(JSON.stringify(original));
      const agora = Date.now();
      copia.id = BL.id();
      copia.nome = (original.nome || 'Sem nome') + ' (cópia)';
      copia.criadoEm = agora;
      copia.atualizadoEm = agora;
      lista.push(copia);
      gravar(lista);
      return copia;
    },
    async excluir(id) {
      gravar(ler().filter(function (f) { return f.id !== id; }));
    }
  };
})();
