/* Como uma ficha é guardada. Valores "null" = ainda não definidos pelas regras. */
BL.novaFicha = function (dados) {
  const d = dados || {};
  const agora = Date.now();
  return {
    versaoModelo: 1,
    id: BL.id(),
    nome: d.nome || '',
    apelido: d.apelido || '',
    nivel: d.nivel || 1,
    classeId: d.classeId || null,
    subclasseId: d.subclasseId || null,
    origemId: d.origemId || null,
    armas: [],
    integridade: { atual: null, max: null },
    estamina: { atual: null, max: null },
    foto: null,
    criadoEm: agora,
    atualizadoEm: agora
  };
};
