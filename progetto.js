// Loaded sync in <head>.
const q = location.search;
addEventListener('DOMContentLoaded', () => {
  // keep the switch when moving between project pages
  if (q) document.querySelectorAll('a[href$=".html"]').forEach(a => a.href = a.getAttribute('href') + q);
  const btns = [...document.querySelectorAll('[data-ba]')], figs = [...document.querySelectorAll('.stack figure')];
  btns.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.ba;
    btns.forEach((x, j) => x.setAttribute('aria-pressed', i === j));
    figs.forEach((f, j) => f.hidden = i !== j);
  }));
});
