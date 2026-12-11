/* Fondos animados (canvas). Para crear uno nuevo: agrega una entrada en FXS
   con init() y draw(), y úsalo con  fx: "nombre"  en content.js */
const FX = (() => {
  const api = { anchor: null };
  const cv = document.getElementById('bg'), c = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, t = 0, cur = null, S = {};
  const m = { x: .5, y: .5, px: -999, py: -999 };
  const R = Math.random, B = '56,189,248';
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = '#0B0D10'; c.fillRect(0, 0, w, h); };
  const fade = a => { c.setLineDash([]); c.fillStyle = `rgba(11,13,16,${a})`; c.fillRect(0, 0, w, h); };
  const line = (x1, y1, x2, y2) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };

  const FXS = {
    /* Espejo infinito: los anillos nacen de la cavidad central de la escultura (api.anchor) */
    rings: { fade: .22,
      init() { S.p = Array.from({ length: 80 }, () => ({ x: R() * w, y: R() * h, r: R() * 2 + .4, v: .15 + R() * .5, f: R() * 6 })); S.u = []; },
      click(x, y) { S.u.push({ x, y, r: 0 }); },
      draw() {
        const A = api.anchor, cx = A ? A.x : w * .7, cy = A ? A.y : h * .5, pd = Math.hypot(m.px - cx, m.py - cy);
        if (t % 240 === 0) S.u.push({ x: cx, y: cy, r: 0 });
        const g = c.createRadialGradient(cx, cy, 0, cx, cy, h * .7); g.addColorStop(0, `rgba(${B},.2)`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 24; i++) { const r = 40 + i * 32 + Math.sin(t * .02 + i * .4) * 7, k = Math.max(0, 1 - Math.abs(pd - r) / 80);
          c.strokeStyle = `rgba(${B},${Math.min(.9, .55 - i * .02 + k * .45)})`; c.lineWidth = (i % 5 ? .6 : 1.3) + k * 1.4; c.setLineDash(i % 2 ? [] : [3, 10]); c.lineDashOffset = t * (i % 2 ? 0 : .3) * (i % 4 < 2 ? 1 : -1); c.beginPath(); c.arc(cx, cy, r, 0, 6.283); c.stroke(); }
        c.setLineDash([]);
        S.u.forEach(u => { u.r += 4.5; c.strokeStyle = `rgba(237,235,230,${Math.max(0, .55 * (1 - u.r / 900))})`; c.lineWidth = 1.6; c.beginPath(); c.arc(u.x, u.y, u.r, 0, 6.283); c.stroke(); }); S.u = S.u.filter(u => u.r < 900);
        S.p.forEach(p => { p.y -= p.v; if (p.y < -5) { p.y = h + 5; p.x = R() * w; } c.fillStyle = `rgba(${B},${.25 + .25 * Math.sin(t * .03 + p.f)})`; c.beginPath(); c.arc(p.x + Math.sin(t * .01 + p.f) * 12, p.y, p.r, 0, 6.283); c.fill(); });
      } },

    /* Hifas de Aspergillus que crecen y se ramifican */
    hyphae: { fade: .035,
      init() { S.t = Array.from({ length: 16 }, () => this.tip()); },
      tip(x = R() * w, y = R() * h, a = R() * 6.283) { return { x, y, a, l: 120 + R() * 200 }; },
      move(x, y) { if (S.t.length < 300) S.t.push(this.tip(x, y)); },
      draw() {
        S.t.forEach(p => { p.a += (R() - .5) * .45; const x = p.x + Math.cos(p.a) * 2.4, y = p.y + Math.sin(p.a) * 2.4;
          c.strokeStyle = p.l % 7 < 1 ? 'rgba(201,212,106,.55)' : `rgba(${B},.4)`; c.lineWidth = .8; line(p.x, p.y, x, y); p.x = x; p.y = y; p.l--;
          if (R() < .022 && S.t.length < 300) S.t.push(this.tip(x, y, p.a + (R() < .5 ? -.9 : .9)));
          if (p.l % 40 === 0) { c.fillStyle = 'rgba(201,212,106,.7)'; c.beginPath(); c.arc(x, y, 1.8, 0, 6.283); c.fill(); } });
        S.t = S.t.filter(p => p.l > 0 && p.x > -20 && p.x < w + 20 && p.y > -20 && p.y < h + 20);
        while (S.t.length < 10) S.t.push(this.tip());
      } },

    /* Cavidades de coral copa: anillos plateados y naranja que respiran hacia el cursor */
    cups: { fade: .16,
      init() { S.c = Array.from({ length: 8 }, () => ({ x: R() * w, y: R() * h, vx: (R() - .5) * .3, vy: (R() - .5) * .3, r: 50 + R() * 70, a: R() * 3 })); },
      draw() {
        S.c.forEach(o => { o.x += o.vx; o.y += o.vy; if (o.x < 0 || o.x > w) o.vx *= -1; if (o.y < 0 || o.y > h) o.vy *= -1;
          const k = 1 + Math.max(0, 1 - Math.hypot(o.x - m.px, o.y - m.py) / 280) * .7;
          for (let i = 1; i <= 10; i++) { c.strokeStyle = i > 8 ? 'rgba(245,158,11,.4)' : `rgba(210,220,235,${.4 - i * .03})`; c.lineWidth = i > 8 ? 1.2 : .7;
            c.beginPath(); c.ellipse(o.x, o.y, o.r * k * i / 10, o.r * k * i / 10 * .6, o.a + t * .002, 0, 6.283); c.stroke(); }
          c.fillStyle = 'rgba(11,13,16,.9)'; c.beginPath(); c.ellipse(o.x, o.y, o.r * k * .1, o.r * k * .06, o.a, 0, 6.283); c.fill(); });
      } },

    /* Tentáculos pulpoides sobre ruinas en perspectiva */
    tentacles: { fade: .25,
      draw() {
        const hz = h * .7; c.lineWidth = .6; c.strokeStyle = `rgba(${B},.14)`;
        for (let i = -14; i <= 14; i++) line(w / 2 + i * 26, hz, w / 2 + i * 150, h);
        for (let j = 0; j < 9; j++) { const y = hz + (h - hz) * Math.pow(j / 8, 2); line(0, y, w, y); }
        for (let k = 0; k < 7; k++) { let x = w * (.06 + k * .15), y = h + 10, a = -Math.PI / 2 + Math.sin(t * .012 + k) * .35 + (m.x - .5) * .6;
          for (let s = 0; s < 42; s++) { a += Math.sin(t * .025 + s * .22 + k * 2) * .06; const L = h * .017 + 2, nx = x + Math.cos(a) * L, ny = y + Math.sin(a) * L;
            c.strokeStyle = `rgba(${B},${.6 - s * .012})`; c.lineWidth = Math.max(.6, 7 - s * .16); line(x, y, nx, ny);
            if (s % 3 === 0 && s > 3) { c.fillStyle = 'rgba(237,235,230,.35)'; c.beginPath(); c.arc(x + Math.sin(a) * 3, y - Math.cos(a) * 3, 1.3, 0, 6.283); c.fill(); }
            x = nx; y = ny; } }
      } },

    /* Retícula hexápoda + pulsos ultrasónicos */
    hex: { fade: .3,
      init() { S.p = []; },
      move(x, y) { if (S.p.length < 8 && t % 6 === 0) S.p.push({ x, y, r: 0 }); },
      draw() {
        if (t % 140 === 0) S.p.push({ x: R() * w, y: R() * h, r: 0 });
        S.p.forEach(p => p.r += 3.2); S.p = S.p.filter(p => p.r < 520);
        const s = 40, dx = s * 1.5, dy = s * 1.732;
        for (let i = -1; i * dx < w + s; i++) for (let j = -1; j * dy < h + s; j++) {
          const x = i * dx, y = j * dy + (i % 2 ? dy / 2 : 0); let a = .07, led = 0;
          S.p.forEach(p => { const k = Math.max(0, 1 - Math.abs(Math.hypot(x - p.x, y - p.y) - p.r) / 36); a += k * .45; led += k; });
          c.strokeStyle = `rgba(${B},${Math.min(a, .8)})`; c.lineWidth = .7; c.beginPath();
          for (let v = 0; v < 6; v++) c.lineTo(x + s * .92 * Math.cos(v * 1.0472), y + s * .92 * Math.sin(v * 1.0472)); c.closePath(); c.stroke();
          if (led > .5) { c.fillStyle = `rgba(${B},.9)`; c.beginPath(); c.arc(x, y, 2, 0, 6.283); c.fill(); } }
        S.p.forEach(p => { c.strokeStyle = `rgba(${B},${.3 * (1 - p.r / 520)})`; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.stroke(); });
      } },

    /* Red simpoiética: nodos que se vinculan ("devenir-con") */
    network: { fade: .25,
      init() { S.n = Array.from({ length: Math.min(90, w / 14 | 0) }, () => ({ x: R() * w, y: R() * h, vx: (R() - .5) * .5, vy: (R() - .5) * .5 })); },
      draw() {
        const N = S.n; N.forEach(n => { const dx = m.px - n.x, dy = m.py - n.y, d = Math.hypot(dx, dy); if (d < 220 && d > 1) { n.vx += dx / d * .012; n.vy += dy / d * .012; }
          n.vx *= .995; n.vy *= .995; n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > w) n.vx *= -1; if (n.y < 0 || n.y > h) n.vy *= -1; });
        for (let i = 0; i < N.length; i++) { for (let j = i + 1; j < N.length; j++) { const d = Math.hypot(N[i].x - N[j].x, N[i].y - N[j].y); if (d < 150) { c.strokeStyle = `rgba(${B},${(1 - d / 150) * .45})`; c.lineWidth = .7; line(N[i].x, N[i].y, N[j].x, N[j].y); } }
          c.fillStyle = `rgba(237,235,230,.6)`; c.beginPath(); c.arc(N[i].x, N[i].y, 1.7, 0, 6.283); c.fill(); }
      } },

    /* Campo de flujo: partículas que dibujan trazos como líneas de un boceto en proceso */
    flow: { fade: .045,
      init() { S.p = Array.from({ length: 260 }, () => this.dot()); },
      dot() { return { x: R() * w, y: R() * h, l: 80 + R() * 160, k: R() < .18 }; },
      draw() {
        S.p.forEach(p => {
          let a = Math.sin(p.x * .0032 + t * .0035) * 3.14 + Math.cos(p.y * .0041 - t * .0028) * 3.14;
          const dx = p.x - m.px, dy = p.y - m.py, d = Math.hypot(dx, dy); if (d < 170) a = Math.atan2(dy, dx) + 1.2;
          const nx = p.x + Math.cos(a) * 1.7, ny = p.y + Math.sin(a) * 1.7;
          c.strokeStyle = p.k ? 'rgba(237,235,230,.28)' : `rgba(${B},.38)`; c.lineWidth = p.k ? .6 : .9; line(p.x, p.y, nx, ny);
          p.x = nx; p.y = ny; p.l--; if (p.l <= 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) Object.assign(p, this.dot());
        });
      } },

    /* Plano técnico con cotas y retícula de medición */
    blueprint: { fade: .4,
      draw() {
        c.lineWidth = .5; for (let x = 0; x < w; x += 40) { c.strokeStyle = `rgba(${B},${x % 200 ? .06 : .16})`; line(x, 0, x, h); } for (let y = 0; y < h; y += 40) { c.strokeStyle = `rgba(${B},${y % 200 ? .06 : .16})`; line(0, y, w, y); }
        c.strokeStyle = `rgba(${B},.5)`; c.setLineDash([4, 6]); line(m.px, 0, m.px, h); line(0, m.py, w, m.py); c.setLineDash([]);
        c.strokeStyle = `rgba(${B},.7)`; c.beginPath(); c.arc(m.px, m.py, 14 + Math.sin(t * .08) * 3, 0, 6.283); c.stroke();
        c.fillStyle = '#9DA3AE'; c.font = '11px JetBrains Mono, monospace'; c.fillText(`x ${m.px | 0}  y ${m.py | 0}`, m.px + 20, m.py - 12);
        const y = 90 + (t * .6 % (h - 140)); c.strokeStyle = `rgba(${B},.25)`; line(0, y, w, y);
        c.strokeStyle = `rgba(${B},.55)`; line(40, h - 50, w * .5, h - 50); line(40, h - 58, 40, h - 42); line(w * .5, h - 58, w * .5, h - 42);
      } }
  };

  function set(name) { if (cur === name) return; cur = name; const f = FXS[name]; size(); S = {}; f.init && f.init(); if (reduce) { for (let i = 0; i < 40; i++) { t++; f.draw(); } } }
  function loop() { if (!reduce && cur) { const f = FXS[cur]; fade(f.fade); t++; f.draw(); } requestAnimationFrame(loop); }
  addEventListener('resize', () => { const n = cur; cur = null; set(n); });
  addEventListener('pointermove', e => { m.x = e.clientX / w; m.y = e.clientY / h; m.px = e.clientX; m.py = e.clientY; const f = FXS[cur]; f && f.move && f.move(e.clientX, e.clientY); });
  addEventListener('pointerdown', e => { const q = FXS[cur]; q && q.click && q.click(e.clientX, e.clientY); });
  loop();
  return Object.assign(api, { set });
})();
