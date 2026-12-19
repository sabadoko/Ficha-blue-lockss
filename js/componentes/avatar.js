/* Foto do personagem. Sem foto, mostra as iniciais. Tamanho sempre igual. */
BL.avatar = function (ficha, grande) {
  const caixa = BL.el('div', { class: 'avatar' + (grande ? ' grande' : ''), 'aria-hidden': ficha.foto ? null : 'true' });
  if (ficha.foto) {
    caixa.append(BL.el('img', { src: ficha.foto, alt: 'Foto de ' + (ficha.nome || 'personagem') }));
  } else {
    caixa.textContent = BL.iniciais(ficha.nome);
  }
  return caixa;
};
