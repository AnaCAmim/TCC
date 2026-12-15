/* util.js: funções pequenas usadas por todos os módulos (formatação, DOM, copiar, baixar arquivo). */
"use strict";
window.WS = window.WS || {};
WS.util = (function () {
  const $ = id => document.getElementById(id);
  // número no formato brasileiro (1.234,5)
  const nf = (v, d = 0) => v == null || !isFinite(v) ? '–' : v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  // porcentagem para leitura rápida: sem casas acima de 10%; uma casa até 10%
  const np = v => v == null || !isFinite(v) ? '–' : (v >= 10 ? nf(v, 0) : v > 0 && v < 0.1 ? 'menos de 0,1' : nf(v, 1)) + '%';
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const semAc = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }
  // copia texto para a área de transferência (com alternativa para navegadores sem a API)
  async function copiar(texto, msgOk) {
    try { await navigator.clipboard.writeText(texto); toast(msgOk || 'Copiado'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = texto; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove(); toast(ok ? (msgOk || 'Copiado') : 'Não foi possível copiar: selecione o endereço e use Ctrl+C');
    }
  }
  // oferece um arquivo para baixar (funciona com duplo clique e em servidor)
  function baixar(nome, conteudo, tipo) {
    const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    const a = document.createElement('a'); a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  // Barra única de 100% com legenda em número e % (a cor nunca é a única informação). itens: [{ rot, n, cor, k }]
  function barra100(itens) {
    const tot = itens.reduce((s, i) => s + i.n, 0), pct = n => (tot ? 100 * n / tot : 0);
    if (!tot) return '<p class="hint">Nenhuma notificação de 2019 a 2024.</p>';
    return '<div class="barra100" role="img" aria-label="' + esc(itens.map(i => i.rot + ': ' + nf(i.n) + ' (' + np(pct(i.n)) + ')').join('; ')) + '">' +
      itens.filter(i => i.n).map(i => '<span style="width:' + pct(i.n) + '%;background:' + i.cor + '"></span>').join('') + '</div>' +
      '<ul class="leg100">' + itens.map(i => '<li data-k="' + i.k + '"><span class="sw" style="background:' + i.cor + '"></span><span>' + i.rot + ': <b>' + nf(i.n) + '</b> ' +
        (i.n === 1 ? 'caso' : 'casos') + ' (<span class="pct">' + np(pct(i.n)) + '</span>)</span></li>').join('') + '</ul>';
  }
  // Gráfico por ano com dica: o SVG é a imagem (role="img", com todos os números no aria-label) e, por cima, um botão
  // transparente por ano mostra a dica no mouse, no toque e no teclado. W, H: viewBox; alvos: [{ x0, x1, y, t, rot }] na mesma escala
  // (y = onde a dica se apoia; sem y, a dica fica ao lado do ano, para não cobrir as linhas)
  function grafDica(svg, W, H, alvos) {
    const pc = (v, t) => (100 * v / t).toFixed(3) + '%';
    return '<div class="graf">' + svg + alvos.map((a, i) => '<button type="button" class="alvo noprint" tabindex="0" data-i="' + i + '" style="left:' + pc(a.x0, W) + ';width:' + pc(a.x1 - a.x0, W) + '"' +
      (a.y == null ? '' : ' data-base="' + pc(H - a.y, H) + '"') + ' data-t="' + esc(a.t) + '" aria-label="' + esc(a.rot || a.t) + '"></button>').join('') + '<div class="dica noprint" aria-hidden="true" hidden></div></div>';
  }
  function dicaAno(b) {
    const g = b.closest('.graf'), d = g.querySelector('.dica'), LG = g.clientWidth;
    d.textContent = b.dataset.t; d.hidden = false;
    const w = d.offsetWidth, cabe = x => Math.max(0, Math.min(LG - w, x));
    if (b.dataset.base) { d.style.bottom = 'calc(' + b.dataset.base + ' + 4px)'; d.style.left = cabe(b.offsetLeft + b.offsetWidth / 2 - w / 2) + 'px'; }
    else { const dir = b.offsetLeft + b.offsetWidth + 4; d.style.top = '0'; d.style.left = cabe(dir + w <= LG ? dir : b.offsetLeft - w - 4) + 'px'; }
  }
  function semDicaAno(g) { const d = g && g.querySelector('.dica'); if (d) d.hidden = true; }
  const alvoDe = e => e.target.closest && e.target.closest('.graf .alvo');
  ['mouseover', 'focusin', 'click'].forEach(ev => document.addEventListener(ev, e => { const b = alvoDe(e); if (b) dicaAno(b); }));
  document.addEventListener('mouseout', e => {
    const b = alvoDe(e); if (!b) return;
    const f = document.activeElement, g = b.closest('.graf');
    if (f !== b && g.contains(f) && f.matches('.alvo:focus-visible')) dicaAno(f); else if (f !== b || !f.matches(':focus-visible')) semDicaAno(g);
  });
  document.addEventListener('focusout', e => { const b = alvoDe(e); if (b) semDicaAno(b.closest('.graf')); });
  // Esc com o foco num ano: o 1º fecha só a dica; o 2º fecha a ficha ou a comparação, como antes
  document.addEventListener('keydown', e => {
    const b = e.key === 'Escape' && alvoDe(e), d = b && b.closest('.graf').querySelector('.dica');
    if (d && !d.hidden) { d.hidden = true; e.preventDefault(); e.stopPropagation(); }
  }, true);
  return { $, grafDica, nf, np, css, semAc, esc, toast, copiar, baixar, barra100 };
})();
