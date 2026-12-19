/* Navegação entre as telas (pelo endereço depois do #) */
(function () {
  const raiz = document.getElementById('app');
  const linkFichas = document.getElementById('nav-fichas');

  function rotear() {
    const hash = location.hash || '#/';
    const m = hash.match(/^#\/ficha\/(.+)$/);
    if (m) {
      let id = m[1];
      try { id = decodeURIComponent(id); } catch (e) {}
      linkFichas.removeAttribute('aria-current');
      BL.telas.ficha.renderizar(raiz, id);
    } else {
      linkFichas.setAttribute('aria-current', 'page');
      BL.telas.biblioteca.renderizar(raiz);
    }
  }

  window.addEventListener('hashchange', function () { window.scrollTo(0, 0); rotear(); });
  rotear();
})();
