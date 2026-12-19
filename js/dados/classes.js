/* CLASSES.
   null = ainda não definido no sistema (não inventamos valores).
   Quando definir Integridade, Estamina e perícias, é só preencher aqui. */
BL.classes = [
  {
    id: 'atacante', nome: 'Atacante', descricao: null,
    integridade: null, estamina: null,
    // Proposta atual: escolher uma de cada grupo
    periciasTreinadas: [
      { escolhas: 1, opcoes: ['chute', 'precisao'] },
      { escolhas: 1, opcoes: ['drible', 'passe'] }
    ],
    habilidadeBase: null
  },
  { id: 'meio-campista', nome: 'Meio-Campista', descricao: null, integridade: null, estamina: null, periciasTreinadas: null, habilidadeBase: null },
  { id: 'defensor',      nome: 'Defensor',      descricao: null, integridade: null, estamina: null, periciasTreinadas: null, habilidadeBase: null },
  { id: 'goleiro',       nome: 'Goleiro',       descricao: null, integridade: null, estamina: null, periciasTreinadas: null, habilidadeBase: null }
];
