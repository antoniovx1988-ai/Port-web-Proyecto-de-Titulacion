/* Navegación por vistas (sin scroll de página): #/seccion/subapartado */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view'), subnav = $('#subnav');
let LIST = [], subsHere = [];

/* ---------- placeholders SVG ---------- */
const ph = (label, file) => `<svg viewBox="0 0 800 600" role="img" aria-label="Espacio para ${label}" preserveAspectRatio="xMidYMid slice"><rect width="800" height="600" fill="#14181F"/><g fill="none" stroke="#38BDF8" stroke-opacity=".28">${[40,80,120,160,200].map(r => `<circle cx="400" cy="290" r="${r}"/>`).join('')}<path d="M400 290C330 250 300 190 330 140M400 290C470 250 500 190 470 140M400 290C330 330 290 390 320 440M400 290C470 330 510 390 480 440" stroke-opacity=".5"/></g><path d="M40 70V40h30M760 70V40h-30M40 530v30h30M760 530v30h-30" stroke="#9DA3AE" stroke-opacity=".5" fill="none"/><text x="400" y="505" text-anchor="middle" fill="#EDEBE6" font-family="Georgia,serif" font-size="30">${label}</text><text x="400" y="535" text-anchor="middle" fill="#9DA3AE" font-family="monospace" font-size="15">${file}</text></svg>`;
const mediaBtn = (m, i, cls = '') => `<button class="media ${cls}" data-i="${i}" data-src="${m.src}" data-label="${m.label}" aria-label="Ampliar: ${m.label}">${ph(m.label, m.src)}</button>`;
/* Busca la imagen como .webp y, si no existe, como .jpg / .jpeg / .png con el mismo nombre */
function loadImg(src, ok, fail) { const c = [src, ...['jpg', 'jpeg', 'png'].map(e => src.replace(/\.webp$/i, '.' + e))]; (function next(i) { if (i >= c.length) return fail && fail(); const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = () => next(i + 1); im.src = c[i]; })(0); }
function hydrate(root) { $$('.media', root).forEach(b => loadImg(b.dataset.src, im => { im.alt = b.dataset.label; b.style.setProperty('--ar', im.naturalWidth + '/' + im.naturalHeight); b.replaceChildren(im); })); }

/* ---------- escultura de portada: masas tubulares con cavidad-espejo (ref. dibujo de la obra) ----------
   Se mueve con el mouse (parallax por profundidad), se acerca/ilumina al aproximarte y su cavidad central emite los anillos del fondo. */
const MASSES = [ /* x, y, escala, rotación, profundidad, fase */
  [270, 215, 1.55, 0, .35, 0], [150, 150, .8, -8, .7, 2], [400, 120, .78, 6, .8, 4], [300, 388, .72, 0, .6, 1],
  [190, 42, .2, 0, 1.4, 3], [92, 322, .36, 10, 1.2, 5], [452, 322, .32, -10, 1.5, 2.5], [165, 272, .28, 0, 1.6, 6] ];
const THREADS = [[0, 1], [0, 2], [0, 3], [0, 7], [1, 4], [2, 6], [3, 5]];
const SCULPT = (() => {
  const mass = ([x, y, s, rot, dp, ph], i) => `<g class="mass" data-x="${x}" data-y="${y}" data-s="${s}" data-rot="${rot}" data-depth="${dp}" data-ph="${ph}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g class="br" style="animation-delay:${-ph * 1.3}s">
    <ellipse cx="0" cy="44" rx="96" ry="20" fill="rgba(56,189,248,.07)"/>
    <ellipse class="pl" ${i === 0 ? 'id="mainpool"' : ''} cx="0" cy="3" rx="44" ry="19" fill="url(#pool)"/>
    <g class="rip"><ellipse cx="0" cy="3" rx="34" ry="14"/><ellipse cx="0" cy="3" rx="23" ry="9"/><ellipse cx="0" cy="3" rx="12" ry="4.5"/></g>
    ${['o', 'f', 'b', 'h'].map(c => ['r1', 'r2', 'r3', 'r4'].map(p => `<use href="#${p}" class="t ${c}"/>`).join('')).join('')}</g></g>`;
  return `<svg class="sc" viewBox="0 0 540 450"><defs>
  <radialGradient id="pool" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#EDEBE6" stop-opacity=".9"/><stop offset=".6" stop-color="#38BDF8" stop-opacity=".4"/><stop offset="1" stop-color="#1D4ED8" stop-opacity=".15"/></radialGradient>
  <path id="r1" d="M-70 6C-72 -30 -32 -46 0 -42C36 -46 74 -28 72 6C70 40 32 52 0 48C-34 52 -68 40 -70 6Z"/>
  <path id="r2" d="M-52 -18C-24 -68 34 -64 54 -20C72 14 44 26 22 10"/><path id="r3" d="M-58 30C-92 12 -98 -30 -62 -36"/><path id="r4" d="M30 -42C50 -70 92 -52 84 -22C80 -4 66 -2 56 -8"/></defs>
  <g class="th">${THREADS.map(([a, b]) => `<path data-a="${a}" data-b="${b}"/>`).join('')}</g>${MASSES.map(mass).join('')}</svg>`;
})();

const sculpt = $('#sculpt'); sculpt.innerHTML = SCULPT;
const mouse = { x: innerWidth * .6, y: innerHeight * .4 }; let raf = 0;
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
function tick(t) {
  if (sculpt.hidden) { raf = 0; return; }
  const nx = mouse.x / innerWidth - .5, ny = mouse.y / innerHeight - .5, P = [];
  $$('.mass', sculpt).forEach(g => {
    const d = +g.dataset.depth, ph = +g.dataset.ph, x = +g.dataset.x, y = +g.dataset.y, s = +g.dataset.s, r = +g.dataset.rot;
    const ox = -nx * d * 60 + Math.sin(t * .0005 + ph) * 8 * d, oy = -ny * d * 44 + Math.cos(t * .0004 + ph) * 7 * d;
    const b = g.getBoundingClientRect(), prox = Math.max(0, 1 - Math.hypot(mouse.x - (b.left + b.width / 2), mouse.y - (b.top + b.height / 2)) / 340);
    g.setAttribute('transform', `translate(${x + ox} ${y + oy}) rotate(${r + nx * d * 10 + Math.sin(t * .0003 + ph) * 2}) scale(${s * (1 + prox * .09)})`);
    g.querySelector('.pl').style.opacity = .6 + prox * .4; P.push([x + ox, y + oy]);
  });
  $$('.th path', sculpt).forEach(p => { const [ax, ay] = P[p.dataset.a], [bx, by] = P[p.dataset.b]; p.setAttribute('d', `M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 - 45} ${bx} ${by}`); });
  const mp = $('#mainpool'); if (mp) { const b = mp.getBoundingClientRect(); FX.anchor = { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) raf = requestAnimationFrame(tick); else raf = 0;
}
function setSculpt(on) { sculpt.hidden = !on; if (on) { if (!raf) raf = requestAnimationFrame(tick); } else { cancelAnimationFrame(raf); raf = 0; FX.anchor = null; } }

/* ---------- videos: acepta el enlace normal de YouTube / Vimeo / Google Drive, o un archivo (.mp4/.webm) ---------- */
function videoHtml(url, title = 'Video') {
  let u = (url || '').trim(), m; if (!u) return '';
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(u)) return `<video src="${u}" controls playsinline preload="metadata"></video>`;
  if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/))) u = `https://www.youtube.com/embed/${m[1]}`;
  else if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) u = `https://player.vimeo.com/video/${m[1]}`;
  else if ((m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) u = `https://drive.google.com/file/d/${m[1]}/preview`;
  return `<iframe src="${u}" title="${title}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}
const noVideo = '<span>Video de funcionamiento</span><small>Pega el enlace en <code>video</code> dentro de content.js</small>';

/* ---------- vistas ---------- */
const subLinks = (sec, items) => { subsHere = items.map(i => `#/${sec}/${i.id}`);
  subnav.innerHTML = items.map((it, i) => `<a href="#/${sec}/${it.id}" data-id="${it.id}"><b>${i + 1}</b>${it.short || it.title}</a>`).join(''); subnav.hidden = false; };
const pick = (items, id) => items.find(i => i.id === id) || items[0];

function home() {
  FX.set('rings'); subnav.hidden = true; subsHere = [];
  return `<section class="home"><div class="home-head"><p class="meta">${SITE.program}</p><h1>${SITE.title}</h1><p class="authors">${SITE.authors}</p></div>
  <div class="glass statement"><h2 class="label">Statement de artista</h2><div class="cols">${SITE.statement.map(p => `<p>${p}</p>`).join('')}</div></div>
  <nav class="portals" aria-label="Secciones">${SITE.portals.map(p => `<a href="#/${p.to}"><span class="meta">${p.n}</span><strong>${p.t}</strong><em>${p.d}</em></a>`).join('')}</nav></section>`;
}

function genealogia(id) {
  const items = SITE.genealogia.items; const o = pick(items, id); subLinks('genealogia', items.map(i => ({ ...i, short: i.title }))); FX.set(o.fx);
  LIST = items.flatMap(i => i.media); const base = items.slice(0, items.indexOf(o)).reduce((n, i) => n + i.media.length, 0);
  const rest = o.media.slice(1);
  const tabs = ['Ficha técnica', 'Sustento conceptual'].concat(o.video !== undefined ? ['Video'] : []);
  return { id: o.id, html: `<section class="split"><div class="pane-media">${mediaBtn(o.media[0], base, 'main')}${rest.length ? `<div class="thumbs">${rest.map((m, i) => mediaBtn(m, base + i + 1)).join('')}</div>` : ''}</div>
  <div class="glass pane-info"><h2>${o.title}</h2><p class="byline">${o.author} · ${o.year}</p>
  <div class="tabs" role="tablist">${tabs.map((t, i) => `<button data-tab="${i}" class="${i ? '' : 'on'}" role="tab">${t}</button>`).join('')}</div>
  <div class="tp on"><dl class="spec">${o.ficha.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
  <div class="tp"><p class="read">${o.concepto}</p></div>
  ${o.video !== undefined ? `<div class="tp">${o.video ? `<div class="video on">${videoHtml(o.video, o.title)}</div>` : `<div class="video">${noVideo}</div>`}</div>` : ''}</div></section>` };
}

function titulacion(id) {
  const items = SITE.titulacion.items; const o = pick(items, id); const i = items.indexOf(o);
  subLinks('titulacion', items.map(x => ({ ...x, short: x.short }))); FX.set(o.fx);
  return { id: o.id, html: `<section class="reader-wrap"><article class="glass reader" tabindex="0"><h2>${o.title}</h2><div class="essay">${[].concat(o.text).map(p => `<p>${p}</p>`).join("")}</div></article>
  <aside class="chips"><p class="meta">Palabras clave</p>${o.chips.map(c => `<span>${c}</span>`).join('')}
  <div class="pn">${i > 0 ? `<a href="#/titulacion/${items[i - 1].id}">‹ Anterior</a>` : ''}${i < items.length - 1 ? `<a href="#/titulacion/${items[i + 1].id}">Siguiente ›</a>` : ''}</div></aside></section>` };
}

function maqueta(id) {
  const v = SITE.maqueta.visor, s = SITE.maqueta.sistema; const o = id === 'sistema' ? s : v;
  subLinks('maqueta', [{ ...v, short: v.title }, { ...s, short: s.title }]); FX.set(o.fx);
  if (o === v) { LIST = v.media; return { id: 'visor', html: `<section class="viewer"><div class="vmain">${mediaBtn(v.media[0], 0, 'main')}<div class="video vbox" id="vbox" hidden></div><div class="vbar"><p class="meta" id="vcap">${v.media[0].label}</p><div class="vmode" id="vmode" ${v.media[0].video !== undefined ? '' : 'hidden'}><button data-mode="img" class="on">Imagen</button><button data-mode="vid">▶ Video</button></div></div></div>
    <div class="vthumbs">${v.media.map((m, i) => `<button class="vt ${i ? '' : 'on'}" data-v="${i}"><span class="n">0${i + 1}</span><span class="t">${m.label}</span>${m.video !== undefined ? '<em class="tag">VIDEO</em>' : ''}<i>→</i></button>`).join('')}</div></section>` }; }
  const L = s.layers;
  return { id: 'sistema', html: `<section class="system"><div class="stage3d"><div class="stack">${L.map((l, i) => `<div class="slab s${i} ${i === 3 ? 'on' : ''}" style="--i:${i}" data-layer="${i}"></div>`).join('')}</div></div>
  <div class="glass layers"><h2>${s.title}</h2>${L.map((l, i) => `<button data-layer="${i}" class="${i === 3 ? 'on' : ''}"><strong>${l.t}</strong><span>${l.d}</span></button>`).reverse().join('')}</div></section>` };
}

function proceso() {
  const p = SITE.proceso; FX.set(p.fx); subnav.hidden = true; subsHere = [];
  return { id: 'proceso', html: `<section class="proceso"><div class="glass pbox"><p class="meta">${p.kicker}</p><h2>${p.title}</h2><p class="pt">${p.text}</p>
  <a class="pbtn" href="${p.url}" target="_blank" rel="noopener noreferrer"><span>${p.label}</span><i aria-hidden="true">↗</i></a><p class="meta">${p.url.replace('https://www.', '')}</p></div></section>` };
}

/* ---------- router ---------- */
function route() {
  const [sec = 'inicio', sub] = location.hash.replace(/^#\/?/, '').split('/'); let r;
  if (sec === 'genealogia') r = genealogia(sub); else if (sec === 'titulacion') r = titulacion(sub); else if (sec === 'maqueta') r = maqueta(sub); else if (sec === 'proceso') r = proceso();
  view.className = 'view' + (sec === 'inicio' || sec === 'proceso' || !SITE[sec] ? ' is-home' : '');
  view.innerHTML = r ? r.html : home(); const key = r ? sec : 'inicio';
  $$('.nav nav a').forEach(a => a.classList.toggle('on', a.dataset.sec === key));
  if (r) $$('a', subnav).forEach(a => a.classList.toggle('on', a.dataset.id === r.id));
  setSculpt(key === 'inicio'); const on = $('.nav nav a.on'); if (on && innerWidth <= 900) on.scrollIntoView({ inline: 'center', block: 'nearest' }); hydrate(view); view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); view.scrollTop = 0;
}
addEventListener('hashchange', route); route();

/* ---------- interacciones ---------- */
view.addEventListener('click', e => {
  const t = e.target.closest('[data-tab],[data-layer],[data-v],[data-mode],.media'); if (!t) return;
  if (t.dataset.tab) { $$('.tabs button', view).forEach(b => b.classList.toggle('on', b === t)); $$('.tp', view).forEach((p, i) => p.classList.toggle('on', i == t.dataset.tab)); }
  else if (t.dataset.layer) { $$('[data-layer]', view).forEach(b => b.classList.toggle('on', b.dataset.layer === t.dataset.layer)); }
  else if (t.dataset.mode) { const main = $('.media.main', view), vb = $('#vbox'), m = LIST[+main.dataset.i], vid = t.dataset.mode === 'vid'; $$('#vmode button', view).forEach(b => b.classList.toggle('on', b === t));
    main.hidden = vid; vb.hidden = !vid; vb.classList.toggle('on', vid && !!m.video); vb.innerHTML = vid ? (m.video ? videoHtml(m.video, m.label) : noVideo) : ''; }
  else if (t.dataset.v) { const i = +t.dataset.v, main = $('.media.main', view), m = LIST[i]; $$('.vt', view).forEach(b => b.classList.toggle('on', b === t)); main.dataset.i = i; main.dataset.src = m.src; main.dataset.label = m.label; main.innerHTML = ph(m.label, m.src); hydrate(main.parentNode); $('#vcap').textContent = m.label; main.hidden = false; $('#vbox').hidden = true; $('#vbox').innerHTML = ''; const vm = $('#vmode'); vm.hidden = m.video === undefined; $$('button', vm).forEach(b => b.classList.toggle('on', b.dataset.mode === 'img')); }
  else if (t.classList.contains('media')) openLB(+t.dataset.i);
});
view.addEventListener('mouseover', e => { const t = e.target.closest('[data-layer]'); if (t) $$('[data-layer]', view).forEach(b => b.classList.toggle('on', b.dataset.layer === t.dataset.layer)); });

/* ---------- lightbox: zoom, arrastre, barras deslizadoras, flechas laterales, clic fuera para cerrar ---------- */
const lb = $('#lb'), stage = $('#lbStage'), cap = $('#lbCap'), sbV = $('#sbV'), sbH = $('#sbH'), hint = $('#lbHint');
let cur = 0, z = 1, px = 0, py = 0, applied = 1, opener, ht, wasZ = false, drag = null, moved = 0;
const box = () => { const el = stage.firstElementChild; if (!el) return null; const r = el.getBoundingClientRect(); return { el, w: r.width / applied, h: r.height / applied }; };
function showHint() { hint.textContent = z > 1 ? 'Arrastra la imagen o usa las barras · clic fuera para cerrar' : 'Rueda o doble clic para acercar · clic fuera para cerrar'; hint.classList.remove('fade'); clearTimeout(ht); ht = setTimeout(() => hint.classList.add('fade'), 3500); }
function apply() {
  const b = box(); if (!b) return;
  const mx = Math.max(0, (b.w * z - stage.clientWidth) / 2), my = Math.max(0, (b.h * z - stage.clientHeight) / 2);
  px = Math.min(mx, Math.max(-mx, px)); py = Math.min(my, Math.max(-my, py));
  b.el.style.transform = `translate(${px}px,${py}px) scale(${z})`; applied = z;
  $('#lbZ').textContent = Math.round(z * 100) + '%'; stage.classList.toggle('zoomed', z > 1);
  const sw = stage.clientWidth, sh = stage.clientHeight;
  sbV.classList.toggle('on', my > 0); sbH.classList.toggle('on', mx > 0);
  if (my > 0) { const L = sbV.clientHeight, t = Math.max(36, L * sh / (b.h * z)), i = sbV.firstElementChild; i.style.height = t + 'px'; i.style.top = (my - py) / (2 * my) * (L - t) + 'px'; }
  if (mx > 0) { const L = sbH.clientWidth, t = Math.max(36, L * sw / (b.w * z)), i = sbH.firstElementChild; i.style.width = t + 'px'; i.style.left = (mx - px) / (2 * mx) * (L - t) + 'px'; }
  if ((z > 1) !== wasZ) { wasZ = z > 1; showHint(); }
}
function zoomAt(k, cx, cy) {
  const r = stage.getBoundingClientRect(), dx = (cx ?? r.left + r.width / 2) - (r.left + r.width / 2), dy = (cy ?? r.top + r.height / 2) - (r.top + r.height / 2);
  const nz = Math.min(8, Math.max(1, z * k)); if (nz === z) return;
  px = dx - (dx - px) * nz / z; py = dy - (dy - py) * nz / z; z = nz; apply();
}
const rst = () => { z = 1; px = py = 0; apply(); }; /* Ajustar a la pantalla */
const actual = () => { const b = box(); if (b && b.el.naturalWidth) { z = Math.min(8, Math.max(1, b.el.naturalWidth / b.w)); px = py = 0; apply(); } }; /* 1:1 = píxel real de la imagen */
function fresh(el) { stage.replaceChildren(el); applied = 1; z = 1; px = py = 0; wasZ = false; apply(); }
function show(i) {
  cur = (i + LIST.length) % LIST.length; const m = LIST[cur], n = cur;
  stage.innerHTML = ph(m.label, m.src); applied = 1; z = 1; px = py = 0; apply();
  loadImg(m.src, im => { if (n === cur) { im.alt = m.label; im.draggable = false; fresh(im); } });
  cap.textContent = `${m.label} (${cur + 1}/${LIST.length})`; $('#lbPrev').hidden = $('#lbNext').hidden = LIST.length < 2; showHint();
}
function openLB(i) { opener = document.activeElement; lb.hidden = false; document.body.style.overflow = 'hidden'; show(i); $('#lbClose').focus(); }
function closeLB() { lb.hidden = true; document.body.style.overflow = ''; opener && opener.focus(); }
$('#lbClose').onclick = closeLB; $('#lbIn').onclick = () => zoomAt(1.4); $('#lbOut').onclick = () => zoomAt(1 / 1.4); $('#lbFit').onclick = rst; $('#lbReset').onclick = actual;
$('#lbPrev').onclick = () => show(cur - 1); $('#lbNext').onclick = () => show(cur + 1);
stage.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY); }, { passive: false });
stage.addEventListener('dblclick', e => z > 1 ? rst() : zoomAt(2.5, e.clientX, e.clientY));
/* arrastrar para mover (solo con zoom); un clic sin arrastre fuera de la imagen cierra el visor */
stage.addEventListener('pointerdown', e => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, px, py, t: e.target }; moved = 0; if (z > 1) { stage.setPointerCapture(e.pointerId); stage.classList.add('grabbing'); } });
stage.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.hypot(dx, dy)); if (z > 1) { px = drag.px + dx; py = drag.py + dy; apply(); } });
stage.addEventListener('pointerup', () => { if (!drag) return; stage.classList.remove('grabbing'); const el = stage.firstElementChild, outside = !(el && el.contains(drag.t)); const click = moved < 6; drag = null; if (click && outside) closeLB(); });
stage.addEventListener('pointercancel', () => { drag = null; stage.classList.remove('grabbing'); });
/* barras deslizadoras (arrastrar el control o pulsar la pista) */
function slider(sb, v) {
  const th = sb.firstElementChild;
  sb.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); sb.setPointerCapture(e.pointerId);
    const r = sb.getBoundingClientRect(), L = v ? r.height : r.width, tl = v ? th.offsetHeight : th.offsetWidth, pos = v ? e.clientY - r.top : e.clientX - r.left;
    const top = v ? th.offsetTop : th.offsetLeft, grab = e.target === th ? pos - top : tl / 2;
    const go = p => { const f = Math.min(1, Math.max(0, (p - grab) / (L - tl))), b = box(); if (!b) return;
      if (v) py = ((b.h * z - stage.clientHeight) / 2) * (1 - 2 * f); else px = ((b.w * z - stage.clientWidth) / 2) * (1 - 2 * f); apply(); };
    go(pos);
    const mv = ev => go(v ? ev.clientY - r.top : ev.clientX - r.left), up = () => { sb.removeEventListener('pointermove', mv); sb.removeEventListener('pointerup', up); };
    sb.addEventListener('pointermove', mv); sb.addEventListener('pointerup', up);
  });
}
slider(sbV, true); slider(sbH, false);
addEventListener('resize', () => { if (!lb.hidden) apply(); });
addEventListener('keydown', e => {
  if (!lb.hidden) {
    const pan = { ArrowLeft: [90, 0], ArrowRight: [-90, 0], ArrowUp: [0, 90], ArrowDown: [0, -90] }[e.key];
    if (e.key === 'Escape') closeLB();
    else if (pan && z > 1) { e.preventDefault(); px += pan[0]; py += pan[1]; apply(); }
    else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === '+' || e.key === '=') zoomAt(1.4); else if (e.key === '-') zoomAt(1 / 1.4); else if (e.key === '0') rst(); else if (e.key === '1') actual();
    return;
  }
  if (!subsHere.length || /input|textarea/i.test(e.target.tagName)) return; const i = subsHere.indexOf(location.hash);
  if (e.key === 'ArrowRight' && i < subsHere.length - 1) location.hash = subsHere[i + 1]; if (e.key === 'ArrowLeft' && i > 0) location.hash = subsHere[i - 1];
});
