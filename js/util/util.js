/* Funções de apoio usadas pelo site inteiro */
window.BL = window.BL || {};

/* Cria elementos HTML de forma segura: BL.el('div', {class:'x', text:'Oi'}, filhos...) */
BL.el = function (tag, props, ...filhos) {
  const e = document.createElement(tag);
  Object.entries(props || {}).forEach(function ([k, v]) {
    if (v === null || v === undefined || v === false) return;
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  });
  filhos.flat(Infinity).forEach(function (f) {
    if (f === null || f === undefined || f === false) return;
    e.append(f.nodeType ? f : document.createTextNode(String(f)));
  });
  return e;
};

BL.id = function () {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'id-' + Date.now().toString(36) + Math.random().toString(16).slice(2);
};

BL.iniciais = function (nome) {
  const p = String(nome || '').trim().split(/\s+/).filter(Boolean);
  if (!p.length) return '?';
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[p.length - 1][0]).toUpperCase();
};

BL.buscar = function (lista, id) {
  return lista.find(function (x) { return x.id === id; }) || null;
};

BL.toast = function (mensagem, tipo) {
  const caixa = document.getElementById('toasts');
  if (!caixa) return;
  const t = BL.el('div', { class: 'toast' + (tipo === 'erro' ? ' erro' : ''), text: mensagem });
  caixa.append(t);
  setTimeout(function () { t.remove(); }, 4200);
};
