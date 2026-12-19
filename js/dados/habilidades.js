/* HABILIDADES. Ainda não há nenhuma cadastrada (nada foi inventado).
   Modelo de uma habilidade, para copiar e preencher:

   {
     id: 'nome-da-habilidade',
     nome: 'Nome da habilidade',
     descricao: 'O que ela faz, em texto.',
     classeId: 'atacante',
     subclasseId: 'falso-9',      // ou null se for Habilidade Geral
     nivelNecessario: 2,
     custoEstamina: null,         // número, ou null se não tiver custo
     efeitoMecanico: null,
     categoria: 'subclasse'       // 'base', 'subclasse' ou 'geral'
   }
*/
BL.habilidades = [];
