/* Primero arma los textos con carta.js y horario.js; después, el recorrido en 3D. Lo propio de este café (colores, taza, palabras, tiempos) está en marca.js. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const html = document.documentElement, MA = window.MARCA, CO = MA.contacto;
  const pesos = (n) => (n == null ? '' : '$' + n.toLocaleString('es-AR'));
  // el botón de escribirles: WhatsApp si el número está confirmado; si no, su Instagram o el teléfono
  const escribirles = (t, tel) => (tel || CO.whatsapp ? 'https://wa.me/' + (tel || CO.whatsapp) + '?text=' + encodeURIComponent(t) : CO.link || 'https://www.instagram.com/' + CO.instagram + '/');
  const crear = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
  const lim = (x, a, b) => Math.max(a, Math.min(b, x)), suave = (a, b, x) => { const k = lim((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  let mov = html.classList.contains('mov');
  const estado = window.estadoDe();

  /* ================= textos ================= */
  // el precio de algo según la carta (si tiene tamaños, el primero)
  const precio = (n) => { for (const c of window.CARTA) for (const [m, , p] of c.items) if (m === n) return pesos(Array.isArray(p) ? p[0][1] : p); if (!MA.sinPrecios) console.warn('No está en la carta:', n); return ''; };
  $$('[data-precio]').forEach((e) => { e.textContent = precio(e.dataset.precio); });
  $$('[data-estado]').forEach((e) => { e.textContent = window.estadoDe(window.CASAS[+e.dataset.estado || 0]).texto; });
  $$('[data-wa]').forEach((a) => { a.href = escribirles(a.dataset.wa, a.dataset.tel); });
  $$('[data-fecha-carta]').forEach((e) => { e.textContent = window.CARTA_FECHA; });

  // horarios: junta los días seguidos que abren igual ("Lunes a viernes 8 a 21")
  $$('.horas').forEach((dl) => {
    const h = window.CASAS[+dl.dataset.casa || 0].horario, t = window.turnosTexto, N = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], O = [1, 2, 3, 4, 5, 6, 0], G = [];
    O.forEach((d) => { const u = G[G.length - 1]; if (u && u.t === t(h[d])) u.d.push(d); else G.push({ t: t(h[d]), d: [d] }); });
    G.forEach((g) => { const a = N[g.d[0]], b = N[g.d[g.d.length - 1]].toLowerCase(), f = crear('div', g.d.includes(estado.dia) ? 'hoy' : ''); f.append(crear('dt', '', g.d.length === 1 ? a : g.d.length === 2 ? `${a} y ${b}` : g.d.length === 7 ? 'Todos los días' : `${a} a ${b}`), crear('i', 'punteo'), crear('dd', '', g.t)); dl.append(f); });
  });

  /* la carta */
  const solapas = $('.solapas'), hoja = $('.hoja'), caso = { cafe: 0 };
  function fila(n, precio, clase) { const p = crear('p', clase || ''); p.append(crear('span', 'n', n)); if (precio != null) p.append(crear('i', 'punteo'), crear('b', '', pesos(precio))); return p; }   // sin precio: solo el nombre
  function mostrar(i, animar) {
    const c = window.CARTA[i]; $$('button', solapas).forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    hoja.replaceChildren(); hoja.setAttribute('aria-label', c.nombre); if (c.nota) hoja.append(crear('p', 'hoja-nota', c.nota));
    const ul = crear('ul'); c.items.forEach(([n, d, p]) => { const li = crear('li', 'item'); if (Array.isArray(p)) { const t = crear('p'); t.append(crear('span', 'n', n)); li.append(t); if (d) li.append(crear('small', '', d)); p.forEach(([k, v]) => li.append(fila(k, v, 't'))); } else { li.append(fila(n, p)); if (d) li.append(crear('small', '', d)); } ul.append(li); });
    hoja.append(ul); if (animar && window.gsap && mov) gsap.from(ul.children, { y: 26, opacity: 0, duration: 0.55, stagger: 0.028, ease: 'power3.out', clearProps: 'all' });
  }
  window.CARTA.forEach((c, i) => { const b = crear('button', '', c.nombre); b.type = 'button'; b.setAttribute('role', 'tab'); if (c.dias && c.dias.includes(estado.dia)) b.append(crear('em', '', 'hoy')); solapas.append(b);
    b.addEventListener('click', () => { mostrar(i, true); const s = solapas, r = b.offsetLeft - (s.clientWidth - b.offsetWidth) / 2; if (s.scrollWidth > s.clientWidth) s.scrollTo({ left: r, behavior: mov ? 'smooth' : 'auto' }); const y = $('.carta-caja').getBoundingClientRect().top + scrollY + $('.carta-titulo').offsetHeight + 30 - $('.barra').offsetHeight; if (scrollY > y) irA(y, true); }); });
  solapas.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const b = $$('button', solapas), i = (b.indexOf(document.activeElement) + k + b.length) % b.length; b[i].focus(); b[i].click(); });
  mostrar(0);

  /* lo que se elige al final del recorrido */
  const tarros = $('.tarros'), OP = window.OPCIONES; let esc = null, elegido = 0;
  function elegir(i, girar) {
    const c = OP[i]; if (i === elegido && girar) return; elegido = i; $$('button', tarros).forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; });
    $('.ficha-origen').textContent = c.arriba; $('.ficha-gusto').textContent = c.abajo; $('.ficha-precio').textContent = pesos(c.precio); const P = $('[data-pedir]'); P.href = c.link || escribirles(c.mensaje || '', c.whatsapp); $('span', P).textContent = c.boton || MA.botonPedir;
    if (girar && esc) { const v = esc.vuelta; gsap.killTweensOf(v); if (esc.tipo === 'paquete') gsap.timeline().to(v, { a: 90, duration: 0.32, ease: 'power2.in' }).add(() => esc.variante(i)).set(v, { a: -90 }).to(v, { a: 0, duration: 0.75, ease: 'back.out(1.5)' }); else gsap.timeline().to(v, { a: 70, s: 0.02, duration: 0.3, ease: 'power2.in' }).add(() => esc.variante(i)).set(v, { a: -90 }).to(v, { a: 0, s: 1, duration: 0.8, ease: 'back.out(1.25)' }); gsap.fromTo('.ficha p', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' }); }
  }
  OP.forEach((c, i) => { const b = crear('button', '', c.nombre); b.type = 'button'; b.setAttribute('role', 'radio'); b.addEventListener('click', () => elegir(i, true)); tarros.append(b); $('.opciones-lista').append(crear('li', '', c.titulo + (c.precio != null ? ', ' + pesos(c.precio) : ''))); });
  tarros.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault(); const n = (elegido + k + OP.length) % OP.length; elegir(n, true); $$('button', tarros)[n].focus(); });
  elegir(0);

  /* qué pedir según la hora. `S.h` es la hora que se está mostrando: la mueve el scroll (en `secciones`) o el dedo, con el solcito de la barra */
  const sol = $('#sol'), barraDia = $('.dia-barra'), uiDia = $('.dia-ui'), reloj = $('.dia-reloj'), frase = $('.dia-frase'), ideas = $('.dia-ideas'), escenario = $('.escenario'), disco = $('.disco'), cieloDia = $('.cielo .cd'), pincel = cieloDia.getContext('2d');
  const S = { h: +sol.min }, ABRE = +sol.min, CIERRA = +sol.max, CORTES = [...window.MOMENTOS.map((m) => m.desde), CIERRA]; let momento = -1, mano = 0, altoL = 0, altoE = 0;   // mano: hasta cuándo manda el dedo sobre la barra
  const hhmm = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; }, escribir = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  sol.addEventListener('keydown', (e) => { const k = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25, PageUp: 1, PageDown: -1 }[e.key]; if (!k) return; e.preventDefault(); sol.value = lim(Math.round((+sol.value + k) * 4) / 4, ABRE, CIERRA); sol.dispatchEvent(new Event('input')); });
  // la luz a cada hora (dirección, altura, fuerza, color, ambiente). Los colores del cielo son de cada café: MARCA.dia.cielos = [[hora, claro, medio, oscuro, sol], …]
  const LUZ = [[6.5, -86, 9, 2.7, 1, 0.52, 0.28, 0.44], [8, -80, 13, 3.0, 1, 0.60, 0.34, 0.50], [10, -56, 34, 2.9, 1, 0.80, 0.57, 0.60], [13, -8, 60, 2.8, 1, 0.92, 0.78, 0.72], [16, 42, 40, 2.9, 1, 0.84, 0.60, 0.62], [18.5, 70, 17, 3.0, 1, 0.60, 0.32, 0.46], [19.2, 79, 11, 2.5, 1, 0.50, 0.26, 0.38], [20, 84, 8, 2.0, 1, 0.42, 0.22, 0.34], [21, 30, 52, 1.5, 1, 0.62, 0.36, 0.24]];
  const entreHoras = (T, h) => { let k = 1; while (k < T.length - 1 && h > T[k][0]) k++; const a = T[k - 1], b = T[k], f = lim((h - a[0]) / (b[0] - a[0]), 0, 1); return window.gsap ? a.map((x, i) => gsap.utils.interpolate(x, b[i], f)) : a; }, segun = (T, h) => T.reduce((r, x) => (h >= x[0] ? x[1] : r), T[0][1]), DI = MA.dia, FR = 1 - (DI.calor ?? 1);
  // la lista del día siempre se lee: elige letra oscura o clara según el color de abajo del cielo y, si hace falta, corre un poco ese color
  const luz = (c) => { const [r, g, b] = gsap.utils.splitColor(c).slice(0, 3).map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, dif = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), LETRA = [DI.texto[0][1], DI.texto[DI.texto.length - 1][1]], TITULO = [DI.palabra[0][1], DI.palabra[DI.palabra.length - 1][1]], TX = { k: 0, va: 0, t: 0, n: 0, menu: '' };
  const cual = (fondo, par, antes) => { const f = luz(fondo), [o, c] = par.map((x) => dif(f, luz(x))); return c > o * (antes ? 0.86 : 1.16) ? 1 : 0; };
  const despegar = (fondo, letra) => { const t = luz(letra), hacia = t > 0.3 ? '#000000' : '#ffffff', va = (m) => dif(luz(gsap.utils.interpolate(fondo, hacia, m)), t) >= 4.8; if (va(0)) return fondo; let a = 0, b = 1; for (let i = 0; i < 7; i++) { const m = (a + b) / 2; va(m) ? (b = m) : (a = m); } return gsap.utils.interpolate(fondo, hacia, b); };
  let D = null;
  function poner(h) {
    S.h = h; const v = entreHoras(LUZ, h), q = entreHoras(DI.cielos, h), Z = escenario.style, ui = uiDia.style;
    if (D) { D.solAz = v[1]; D.solInc = v[2]; D.sol = v[3]; D.solR = v[4]; D.solG = v[5] + (1 - v[5]) * FR * 0.8; D.solB = v[6] + (1 - v[6]) * FR * 0.8; D.amb = v[7]; D.vapor = 0.35 + suave(17, 21, h) * 0.35; }
    if (window.gsap) {
      const va = cual(q[3], LETRA, TX.va), mez = gsap.utils.interpolate;
      if (va !== TX.va) { TX.va = va; if (mov && enDia) gsap.to(TX, { k: va, duration: 0.45, ease: 'sine.inOut', overwrite: true, onUpdate: () => poner(S.h) }); else TX.k = va; }
      const [d0, d1] = LETRA.map((x, i) => (TX.k === 1 - i ? null : despegar(q[3], x))); q[3] = d0 && d1 ? gsap.utils.interpolate(d0, d1, TX.k) : d0 || d1; ui.setProperty('--dtxt', LETRA[TX.va]);
    }
    const u = (h - 5.5) / 15, x = 10 + u * 80, y = 47 - Math.sin(lim(u, 0, 1) * Math.PI) * 35;
    if (window.gsap) {   // el menú de arriba y la palabra gigante miran el cielo que tienen atrás: eligen letra clara u oscura y, si hace falta, la aclaran u oscurecen hasta que se lea
      const mez = gsap.utils.interpolate, W = innerWidth, H = altoE || innerHeight, M = Math.max(W, H), MAX = ['#000000', '#ffffff'], en = (f, py) => { const t = Math.hypot((f - x / 100) * W / (0.82 * M), (py - y / 100 * H) / (0.64 * M)); return luz(t < 0.44 ? mez(q[1], q[2], t / 0.44) : mez(q[2], q[3], lim((t - 0.44) / 0.56, 0, 1))); };
      const leer = (atras, par, antes, meta) => { const peor = (c) => { const l = luz(c); return Math.min(...atras.map((f) => dif(f, l))); }, [o, c] = MAX.map(peor), n = c > o * (antes ? 0.97 : 1.03) ? 1 : 0; let m = 0; while (m < 1 && peor(mez(par[n], MAX[n], m)) < meta) m += 0.1; return [n, mez(par[n], MAX[n], Math.min(1, m))]; };
      [TX.n, TX.menu] = leer([0.1, 0.6, 0.9].map((f) => en(f, 26)), LETRA, TX.n, 4.8); [TX.t, TX.pal] = leer([0.12, 0.5, 0.88].map((f) => en(f, S.yp || H * 0.17)), TITULO, TX.t, 3.4);
    }
    if (altoE) { const M = Math.max(innerWidth, altoE), c = cieloDia, g = pincel.createRadialGradient(0, 0, 0, 0, 0, 1); [0, 0.44, 1].forEach((t, i) => g.addColorStop(t, q[1 + i])); pincel.setTransform(0.82 * M * c.width / innerWidth, 0, 0, 0.64 * M * c.height / altoE, x / 100 * c.width, y / 100 * c.height); pincel.fillStyle = g; pincel.fillRect(-9, -9, 18, 18); }
    Z.setProperty('--dsol', q[4]); Z.setProperty('--dpal', window.gsap ? TX.pal : segun(DI.palabra, h)); ui.setProperty('--dbola', q[4]);
    if (window.gsap) gsap.set(disco, { x: innerWidth * x / 100, y: altoL * y / 100, autoAlpha: enDia ? (DI.sol ?? 0.75) * (1 - suave(20, 20.7, h)) : 0 });
    const t = hhmm(Math.round(h * 12) / 12); if (t !== reloj.textContent) { reloj.textContent = t; sol.setAttribute('aria-valuetext', t); } // de a cinco minutos
    if (performance.now() > mano) sol.value = h; barraDia.style.setProperty('--v', (sol.value - ABRE) / (CIERRA - ABRE));
    const m = window.MOMENTOS.reduce((r, x, i) => (h >= x.desde ? i : r), 0); if (m !== momento) { const antes = momento; momento = m; cambiar(m, antes); }
    const M = window.MOMENTOS[m], fin = CIERRA; escribir(frase, h >= fin - 0.04 ? DI.cierra : h >= fin - 0.5 ? 'Última media hora' : M.frase);
    const n = TX.n ? '1' : ''; if (n !== (html.dataset.noche || '')) { html.dataset.noche = n; if (enDia) tonoBarra(); }
  }
  function cambiar(m, antes) {
    const M = window.MOMENTOS[m]; ideas.replaceChildren(...M.ideas.map((x) => { const [n, k] = Array.isArray(x) ? x : [x, x], li = crear('li'), v = k == null ? '' : precio(k); li.append(crear('span', '', n)); if (v) li.append(crear('i', 'punteo'), crear('b', '', v)); return li; }));
    const p = $('.momento .p'); if (window.gsap && mov && antes >= 0) { gsap.from(ideas.children, { y: 16, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' }); const d = m > antes ? 1 : -1; gsap.killTweensOf($$('.l', p)); gsap.to($$('.l', p), { yPercent: -132 * d, duration: 0.28, stagger: 0.014, ease: 'power2.in', onComplete() { partir(p, M.palabra); acomodar(); gsap.fromTo($$('.l', p), { yPercent: 132 * d }, { yPercent: 0, duration: 0.7, stagger: 0.022, ease: 'power4.out' }); } }); } else { partir(p, M.palabra); acomodar(); }
  }

  /* ================= palabras gigantes: cada letra suelta, pero con su separación real ================= */
  const LE = MA.letras, COLA = LE.cola ? new RegExp(LE.cola) : /[gjpqy]/, lz = document.createElement('canvas').getContext('2d'), med = (t) => { lz.font = LE.fuente.replace('$', '200px'); return lz.measureText(t); }, JUNTA = LE.junta ?? 0.012, hueco = [], huecoX = [], acostada = (w, h) => w >= h && w >= 560;
  function partir(p, txt) { p.replaceChildren(); p.dataset.t = txt; p.classList.toggle('cola', COLA.test(txt)); Array.from(txt).forEach((c, i, a) => { const s = crear('span', 'l', c === ' ' ? '\u00a0' : c); if (MA.letra) MA.letra(s, i, txt); if (i) s.style.marginLeft = ((med(a[i - 1] + c).width - med(a[i - 1]).width - med(c).width) / 200 - JUNTA).toFixed(4) + 'em'; p.append(s); }); }
  function acomodar() {
    if (!mov) return;
    const caja = $('.lemas'), W = caja.clientWidth, H = caja.clientHeight, m = parseFloat(getComputedStyle($('.barra')).paddingLeft), ancho = acostada(W, H), bajo = ancho && H < 560, arriba = $('.barra').offsetHeight;
    const dat = (t) => { const x = med(t); return { w: x.width / 200 * (LE.factor || 1) - JUNTA * (t.length - 1), a: x.actualBoundingBoxAscent / 200, b: Math.max(0, x.actualBoundingBoxDescent / 200), l: (1 + (x.fontBoundingBoxAscent - x.fontBoundingBoxDescent) / 200) / 2 }; };
    const poner = (p, fs, x, base, d) => { p.style.fontSize = fs + 'px'; p.style.left = x + 'px'; p.style.top = base - d.l * fs + 'px'; };
    $$('.lema').forEach((L, i) => {
      const [p, q] = $$('.p', L), a = dat(p.dataset.t), b = dat(q.dataset.t);
      if (ancho) {
        let fs = Math.min((W * [0.40, 0.405, 0.385, 0.375, 0.345, 0.30][i]) / Math.max(a.w, b.w), H * (LE.topeCompu || 0.46)); const y = i === 5 ? H * 0.40 : H * 0.5 + fs * 0.27, y1 = i === 4 ? H * 0.36 : y, y2 = i === 4 ? H * (bajo ? 0.80 : 0.87) : y;
        if (i === 4) for (let k = 0; k < 18 && Math.min(Math.hypot(Math.max(0, W / 2 - m - a.w * fs), Math.max(0, H / 2 - y1)), Math.hypot(Math.max(0, W / 2 - m - b.w * fs), Math.max(0, y2 - b.a * fs - H / 2))) < H * 0.404 + 18; k++) fs *= 0.965;   // las dos palabras quedan afuera del plato redondo
        const cola = /[gjpqy]/.test(p.dataset.t) ? fs * 0.17 : 0; poner(p, fs, m, bajo ? Math.min(y1, $$('.nota')[i].offsetTop - 10 - cola) : y1, a); poner(q, fs, W - m - b.w * fs, bajo && i < 4 ? Math.min(y2, $$('.nota')[i].offsetTop - 10 - cola) : y2, b); huecoX[i] = [m + a.w * fs, W - m - b.w * fs];
      }
      else { // la segunda palabra nunca pisa el texto de abajo; `hueco` guarda el espacio libre entre las dos, para acomodar ahí el 3D
        const tope = H * (LE.tope || 0.245) * (W / H > 0.62 ? 0.8 : 1), f1 = Math.min((W - m * 2) / a.w, tope / a.a), f2 = Math.min((W - m * 2) / b.w, tope / b.a), cola = COLA.test(q.dataset.t) ? f2 * 0.19 : 0, baja = /[gjpqy]/.test(p.dataset.t) ? f1 * (LE.baja ?? 0.13) : 0;
        const y1 = arriba + H * 0.018 + a.a * f1, y2 = Math.min(H * [0.80, 0.80, 0.775, 0.775, 0.80, 0.635][i], $$('.nota')[i].offsetTop - 12 - cola);
        poner(p, f1, (W - a.w * f1) / 2, y1, a); poner(q, f2, (W - b.w * f2) / 2, y2, b); hueco[i] = [(y1 + baja) / H, (y2 - b.a * f2) / H];
      }
    });
    // para fondos partidos en dos: --y0 es el medio entre las dos primeras palabras y --y5 el borde de arriba de lo que se elige (solo en celular)
    const R0 = html.style; if (ancho) { R0.removeProperty('--y0'); R0.removeProperty('--y5'); } else { R0.setProperty('--y0', ((hueco[0][0] + hueco[0][1]) / 2 * H).toFixed(0) + 'px'); R0.setProperty('--y5', $('.elegir').offsetTop - 6 + 'px'); }
    const p = $('.momento .p'), d = dat(p.dataset.t || 'Hola');
    const talle = (x) => (bajo ? Math.min((W * 0.5) / x.w, (H * 0.25) / (x.a + x.b)) : ancho ? Math.min((W * 0.90) / x.w, H * (LE.topeDia || 0.56), (H * 0.315) / (x.a + x.b)) : Math.min((W - m * 2) / x.w, (H * (LE.topeDiaCelu || 0.2)) / x.a)), base = (x) => arriba + H * (bajo ? 0 : ancho ? 0.012 : 0.02) + x.a * talle(x); poner(p, talle(d), bajo ? W - m - d.w * talle(d) : (W - d.w * talle(d)) / 2, base(d), d); S.yp = base(d) - d.a * talle(d) / 2;
    if (ancho && D) {   // en computadora la palabra va arriba, a todo lo ancho, y la taza entera debajo, a la derecha de los precios
      const de = Math.max(...window.MOMENTOS.map((M) => { const x = dat(M.palabra); return base(x) + x.b * talle(x); })) + H * 0.025, hasta = H * 0.955, pa = $('.dia-panel'), libre = pa.offsetLeft + pa.offsetWidth + 14, E0 = escenario.clientHeight, u = Math.min(H / 3.9, (W - libre - m) / 3.5, (hasta - de) / 2.2);
      Object.assign(D, { alto: E0 / u, ox: (libre + W - m) / 2 / W - 0.5, oy: (0.5 - ((de + hasta) / 2 - 0.21 * u) / H) * (H / E0), vapAlto: 0.24 });
    }
    if (!ancho && D) { const de = Math.max(...window.MOMENTOS.map((M) => base(dat(M.palabra)))), a = $('.dia-panel').offsetTop; if (a > de) { D.oy = (0.5 - (de + a) / 2 / H) * (H / escenario.clientHeight); D.vapAlto = lim(((a - de) / 2 / (W / Math.max(D.ancho, D.alto * W / escenario.clientHeight)) - 0.34) / 2.86, 0.2, 1); } } // en celular, la taza del día va en el medio entre la palabra y el reloj, y el vapor se termina antes de la palabra
  }

  /* ================= ir a una parte ================= */
  let lenis = null, enDia = false, telon = null, tonoBarra = () => {};
  function irA(y, directo) { if (lenis) lenis.scrollTo(y, { immediate: !!directo, force: true }); else scrollTo({ top: y, behavior: 'auto' }); }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const d = $(a.getAttribute('href')); if (!d) return; e.preventDefault(); const y = d.id === 'viaje' ? 0 : d.getBoundingClientRect().top + scrollY;
    if (!mov) { irA(y); return; } const t = $('.telon') || document.body.appendChild(crear('i', 'telon')); if (telon) telon.kill();
    telon = gsap.timeline().set(t, { autoAlpha: 1 }).fromTo(t, { yPercent: 101 }, { yPercent: 0, duration: 0.45, ease: 'power3.in' }).add(() => { irA(y, true); ScrollTrigger.update(); }).to(t, { yPercent: -101, duration: 0.6, ease: 'power3.out', delay: 0.12 }).set(t, { autoAlpha: 0 });
  }));

  if (!mov) { quedarQuieta(); return; }
  function quedarQuieta() { mov = false; if (MA.quieta) MA.quieta({ $, $$, crear, lim }); html.classList.remove('mov', 'cargando'); html.classList.add('quieta'); $$('[data-src]').forEach((i) => { i.src = i.dataset.src; i.loading = 'lazy'; }); poner(lim(estado.hora, ABRE, CIERRA)); sol.oninput = () => poner(+sol.value); }

  /* ================= recorrido ================= */
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  $$('.lema .p').forEach((p) => partir(p, p.textContent));
  const tactil = matchMedia('(pointer: coarse)').matches, PASOS = 10.4; html.style.setProperty('--pasos', PASOS); scrollTo(0, 0);
  lenis = new Lenis({ lerp: 0.105, wheelMultiplier: 0.9, autoRaf: false }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); lenis.stop();

  let E = null, tl = null, modo = 'viaje', dpr = Math.min(devicePixelRatio || 1, tactil ? 1.75 : 2), listo = false;
  const debil = tactil && ((navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency || 8) <= 4);
  const carga = $('.carga'), hora = $('.carga-hora'), P = { v: 0, meta: 0 };
  const avance = (v) => { P.meta = Math.max(P.meta, v); };
  const nace = performance.now(), tic = () => { P.v = Math.max(P.v, Math.min(P.meta, (performance.now() - nace) / 1500)); // como mucho un segundo y medio: es un amanecer, no una espera
    carga.style.setProperty('--p', P.v.toFixed(4)); hora.textContent = hhmm(MA.carga[0] + Math.round(P.v * (MA.carga[1] - MA.carga[0]) * 12) / 12); }; gsap.ticker.add(tic);

  const tardanza = setTimeout(() => { if (!listo) { gsap.ticker.remove(tic); quedarQuieta(); lenis.destroy(); lenis = null; } }, 25000);
  import('./3d/cafe3d.min.js').then((m) => m.crear({ lienzo: $('#lienzo'), marca: MA.d3, avance, calidad: debil ? 0.5 : 1 })).then(async (e) => {
    if (!mov) return; esc = e; E = e.estadoBase(); D = Object.assign(e.estadoBase(), { y: e.MESA + 0.72, inc: 17, ancho: 4.0, alto: 5.0, nivel: 0.97, latte: 1, vapor: 0.5, mesa: 0.36, try_: gira(-24), dis: 1, bx: 9 });
    $$('.lema .p').forEach((p) => partir(p, p.dataset.t)); // de nuevo, ahora que ya bajó la tipografía
    medir(); acomodar(); poner(ABRE); construir(); const muestras = [0, 1.5, 2.6, 3.6, 5.2, 6.8, 8.8, 9.9].map((t) => { tl.time(t); return Object.assign({}, E); }); tl.time(0); await e.calentar([...muestras, D]);
    listo = true; clearTimeout(tardanza); gsap.ticker.add(cuadro); window.__cafe = { E, D, esc, get tl() { return tl; }, ir: (t) => irA((t / PASOS) * ($('#viaje').offsetHeight - innerHeight), true) };
    const espera = () => (P.v > 0.985 ? entrar() : requestAnimationFrame(espera)); espera();
  }).catch((err) => { console.error(err); if (!listo) { gsap.ticker.remove(tic); clearTimeout(tardanza); quedarQuieta(); if (lenis) { lenis.destroy(); lenis = null; } } });

  function medir() {
    const w = escenario.clientWidth, h = escenario.clientHeight; altoL = $('.lemas').clientHeight; altoE = h; if (!esc || !w) return; esc.medir(w, h, dpr); esc.puntero.alza = (1 - altoL / h) / 2;
    const p = $('.dia-panel'), libre = p.offsetLeft + p.offsetWidth + 14, u = Math.min(h / 4.6, (w - libre - 12) / 3.5);   // acostada: la taza (3,5 de ancho) entra entera a la derecha de los precios
    Object.assign(D, acostada(w, h) ? { ancho: 4.4, alto: h / u, ox: Math.max(0.13, (libre + 1.75 * u) / w - 0.5), oy: -0.05, vapAlto: 1, mesa: 0.24 } : { ancho: 4.15, alto: 5.0, ox: 0, oy: 0.04, mesa: 0.36 });   // acostada, la sombra va más suave porque cae detrás de los precios
  }

  // lado: 1 como en Alba (producto a la izquierda, asa a la derecha), -1 al revés. `gira` pasa el ángulo de la taza al otro lado
  const LA = (MA.pelicula || {}).lado || 1, gira = (g) => (LA > 0 ? g : 180 - g);

  /* ---- la película: cada línea dice qué cambia, desde cuándo y cuánto dura (1 = tres cuartos de pantalla de scroll) ---- */
  function construir() {
    const LZ = MA.luz || [1, 0.77, 0.53], AM = MA.ambiente || 0.62, W = innerWidth, H = innerHeight, an = acostada(W, H), v = (cel, compu) => (an ? compu : cel), y0 = tl ? tl.time() : 0; if (tl) { tl.scrollTrigger.kill(); tl.kill(); }
    // en celular, cada objeto se encuadra según el hueco real entre las dos palabras (visto: parte del escenario que no tapa la barra del navegador)
    const altoC = escenario.clientHeight, visto = $('.lemas').clientHeight / altoC, asp = W / altoC;
    const entre = (i, alto, llena) => { if (an) return {}; const [p, q] = hueco[i]; return { alto: alto / ((q - p) * visto * llena), oy: (0.5 - (p + q) / 2) * visto }; };
    const FI = MA.pelicula || {}, h1 = entre(0, 2.5, FI.grano || 1.1), h4 = entre(2, 3.1, FI.porta || 0.84), h6 = entre(4, 3.47, 1.08), h7 = entre(5, 3.28, 1), sube = an ? 0 : Math.max(0, 0.5 + 1.49 / Math.max(4.35 / asp, 5.2, 2.35 / ((hueco[3][1] - hueco[3][0]) * visto)) / visto - hueco[3][1] + 0.012) * visto,
      alza2 = an ? 0 : Math.max(0, 0.5 + 1.56 / Math.max(4.5 / asp, 5.4) / visto - hueco[1][1] + 0.012) * visto;   // el medio grano tampoco pisa la segunda palabra
    // en compu las dos palabras van en la misma línea: el grano y la taza se achican y se corren hasta entrar justo en el medio
    // cabe(escena, alto de cuadro, ancho que ocupa, corrimiento, [lo que sale a la izquierda, lo que sale a la derecha]): con los dos últimos tampoco pisa el texto de abajo
    const cabe = (i, alto, ocupa, corre, lados) => {
      if (!an) return [0, 0]; const [p, q] = huecoX[i]; let u = Math.min(altoC / alto, Math.max(60, q - p) * 0.93 / ocupa), c = (p + q) / 2 - corre * u;
      if (lados) { const n = $$('.nota')[i], x = n.offsetLeft + n.offsetWidth + 10; if (c - lados[0] * u < x) { u = Math.min(u, Math.max(40, q - 8 - x) / (lados[0] + lados[1])); c = x + lados[0] * u; } }
      return [altoC / u, c / W - 0.5];
    }, [c1, x1] = cabe(0, 4.5, 1.95, 0), [c2, x2] = cabe(1, 5.3, 1.3, 0, [0.8, 0.8]), [c4, x4] = cabe(2, 5.1, 1.95, 0.1, H < 560 ? [1.05, 1.05] : null), [c5, x5] = cabe(3, 4.9, 2.62, 0.28 * LA, [1.78, LA > 0 ? 1.55 : 1.1]);
    const alto5 = an ? c5 : Math.max(5.2, 2.35 / ((hueco[3][1] - hueco[3][0]) * visto));   // en tablet parada la taza entera entra entre las dos palabras
    const cuarto = $$('.p', $$('.lema')[5])[1].getBoundingClientRect().left, tope = Math.min($('.elegir').offsetLeft - 14, cuarto - 26), u7 = Math.min(altoC / 5, tope / 5.4), ox7 = Math.min(-0.05, (tope - 1.78 * u7) / W - 0.5);   // compu: taza y paquete entran a la izquierda de «un cuarto» y de su ficha
    // en celular, nada ensucia las letras: los granitos sueltos flotan solo entre las dos palabras y el vapor termina antes de «Llevate»
    const entrePalabras = (i) => (an ? {} : { gr0: hueco[i][0] * visto, gr1: hueco[i][1] * visto }), vap7 = an ? 0.4 : lim(((hueco[5][1] - hueco[5][0]) * visto * altoC / 2 / (W / Math.max(4.85, h7.alto * asp)) - 0.04) / 2.87, 0.2, 1);
    Object.assign(E, esc.estadoBase(), { sol: 2.6, solR: LZ[0], solG: LZ[1], solB: LZ[2], amb: AM, solAz: -39 * LA, try_: gira(-20) }, entrePalabras(0), { vapAlto: vap7, ancho: v(2.2, 3.4), alto: v(h1.alto, c1), inc: 3, bokeh: 1, ox: x1, oy: v(h1.oy, 0), grz: v(-36, -32) * LA }); const PO = esc.PORTA, ME = esc.MESA;
    tl = gsap.timeline({ defaults: { ease: 'sine.inOut' } }); const a = (t, d, p, ease) => tl.to(E, Object.assign({ duration: d, ease: ease || 'sine.inOut' }, p), t);
    const L = $$('.lema'), N = $$('.nota');
    const entra = (i, t) => { tl.set(L[i], { autoAlpha: 1 }, t); tl.fromTo($$('.l', L[i]), { yPercent: 132 }, { yPercent: 0, duration: 0.42, stagger: 0.022, ease: 'power3.out', immediateRender: false }, t); tl.fromTo(N[i], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out', immediateRender: false }, t + 0.24); };
    const sale = (i, t) => { tl.fromTo($$('.l', L[i]), { yPercent: 0 }, { yPercent: -132, duration: 0.36, stagger: 0.018, ease: 'power2.in', immediateRender: false }, t); tl.set(L[i], { autoAlpha: 0 }, t + 0.36 + 0.018 * 9); tl.fromTo(N[i], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -18, duration: 0.2, immediateRender: false }, t); };
    const cielo = (c, t, d) => tl.fromTo('.cielo .' + c, { opacity: 0 }, { opacity: 1, duration: d, ease: 'none', immediateRender: false }, t);
    gsap.set(L, { autoAlpha: 0 }); gsap.set(N, { autoAlpha: 0 }); gsap.set('.cielo i:not(.c0)', { opacity: 0 }); gsap.set(L[0], { autoAlpha: 1 }); gsap.set(N[0], { autoAlpha: 1 });

    // 1. el grano
    a(0, 0.95, { gry: 38 * LA, grz: v(-14, -12) * LA, grx: 14 }, 'none'); sale(0, 0.34);
    // 2. se deshace
    cielo('c1', 0.7, 0.5); entra(1, 0.78); if (!an) a(0.6, 0.3, entrePalabras(1)); a(0.7, 0.9, { ancho: v(4.5, 4), alto: v(5.4, c2), y: 0.32, ox: x2, oy: alza2 }); a(0.95, 1.15, { dis: 1 }, 'none'); a(0.95, 1.2, { gry: 92 * LA, grz: -8 * LA }, 'none'); sale(1, 1.78);
    // 3. la molienda cae al portafiltro
    a(1.80, 0.95, { cae: 1 }, 'none'); a(1.78, 0.86, { y: PO + 0.45, ox: 0, oy: 0, inc: 33, ancho: v(4.0, 4.4), alto: v(4.4, 4.5) }); a(2.12, 0.55, { monte: 1 }, 'none'); a(2.66, 0.22, { monte: 0.42 }, 'power2.in');
    // 4. por abajo: gota a gota
    cielo('t1', 2.48, 0.34); cielo('c2', 2.74, 0.42); a(2.70, 0.62, { inc: -29, y: PO - v(0.75, 0.5), ancho: v(3.9, 4), alto: v(Math.max(4.8, h4.alto), c4), ox: x4, pry: FI.pry || -32, bokeh: 0, sol: 2.1, amb: 0.5, relleno: 1.5 }); entra(2, 3.02); a(3.02, 0.55, { crema: 1 }, 'none'); a(3.22, 0.5, { cFin: 0.30 }, 'power1.in'); a(3.72, 0.55, { cFin: 0.52, y: PO - v(1.35, 1.1) }, 'none'); sale(2, 3.94);
    // 5. la taza se llena
    cielo('t2', 4.06, 0.3); cielo('c3', 4.3, 0.42); a(4.14, 0.78, { y: ME + 0.98, inc: 15, ancho: v(4.35, 4.6), alto: alto5, ox: x5, oy: sube, relleno: 0, sol: 2.6, amb: AM }); a(4.27, 0.42, { cFin: 1 }, 'none'); tl.set(E, { plato: 0.46, trz: 9 * LA, trx: 7, ty: 0.22 }, 4.05); entra(3, 4.58);
    a(4.69, 1.08, { nivel: 0.97 }, 'sine.out'); a(4.70, 0.16, { golpe: 1 }); a(4.72, 0.26, { salpica: 0.92 }, 'back.out(1.6)'); a(4.98, 0.5, { salpica: 0.62 }); a(5.48, 0.3, { salpica: 0 }); a(5.56, 0.34, { golpe: 0 }); a(4.7, 0.95, { try_: gira(-34), trz: 5 * LA }); a(5.46, 0.4, { cIni: 1 }, 'none'); a(5.55, 0.5, { trz: 0, trx: 0, plato: 0, ty: 0 }, 'power2.inOut'); sale(3, 5.62);
    // 6. la leche dibuja el gallito
    a(5.92, 0.26, { lFin: 1 }, 'power1.in'); a(6.12, 0.86, { latte: 1 }, 'none'); a(6.10, 0.12, { golpe: 0.35 }); a(6.55, 0.24, { golpe: 0 }); a(6.34, 0.24, { lIni: 1 }, 'none'); a(5.95, 0.9, { inc: 87, try_: gira(0), y: ME + 0.95, ancho: v(4.3, 5), alto: v(h6.alto * 1.08, 4.9), ox: 0, oy: v(h6.oy, 0) }); cielo('c4', 6.1, 0.5); entra(4, 6.62); a(6.85, 0.85, { ancho: v(3.1, 3.6), alto: v(h6.alto, 4.3) }, 'none'); sale(4, 7.42);
    // 7. un cuarto para llevar. El paquete y la taza no se tocan: en celular el plato cae y quedan lado a lado; en compu entra también el plato
    if (!an) a(7.5, 0.5, { plato: 8, ty: -0.083 }, 'power2.in');
    cielo('c5', 7.5, 0.5); a(7.5, 0.85, { inc: v(FI.inc || 16, FI.incCompu || 11), y: ME + v(0.93, 1.05) + (FI.sube || 0), ancho: v(4.85, 5.6), alto: v(h7.alto, altoC / u7), oy: v(h7.oy, -0.06), ox: v(0, H < 560 ? Math.min(-0.11, ox7) : ox7), tx: v(0.76 * LA, -1.78), try_: v(gira(-26), gira(-6)), z: 0, solAz: v(-39, -30) * LA, solInc: v(40, 60) });
    const px = FI.px || 0, pz = FI.pz || 0; tl.set(E, { bx: v(-5 * LA, 5), by: 0, bz: v(-0.05, -0.95) + pz, bry: v(70 * LA, -60), sux: v(0, -1.35) }, 7.4); a(7.62, 0.75, { bx: v((-1.26 + px) * LA, 0.94 + px), bry: v(24 * LA, -20) }, 'power3.out'); a(7.72, 0.9, { sueltos: 1 }, 'none'); a(7.95, 0.4, { mesa: 0.32, vapor: 0.4 }); entra(5, 7.98); a(8.4, 1.1, { bry: v(10 * LA, -8), az: 6 * LA }, 'none'); sale(5, 9.22);
    // 8. la ola
    a(9.2, 0.95, { ola: 1 }, 'none'); tl.to({}, { duration: 0.05 }, PASOS - 0.05);
    tl.fromTo('.linea b', { scaleX: 0 }, { scaleX: 1, duration: 7.4, ease: 'none' }, 0);
    ScrollTrigger.create({ trigger: '#viaje', start: 'top top', end: 'bottom bottom', scrub: tactil ? 0.5 : 0.7, animation: tl }); tl.time(y0);
  }

  /* ---- reloj, nombre de la etapa y color de los textos ---- */
  const RELOJ = MA.reloj, ETAPAS = [0, 0.5, 2.75, 4.45, 6.4, 7.8].map((t, i) => [t, MA.etapas[i]]), TONOS = [[0, 0], [0.95, 1], [2.86, 2], [4.42, 3], [6.35, 4], [7.75, 5]], claroEn = (t, L = MA.tonos) => L[TONOS.reduce((r, x) => (t >= x[0] ? x[1] : r), 0)], elReloj = $('.reloj'), laEtapa = $('.etapa'), pieE = $('.pie-escena'), barra = $('.barra'); let ultimo = '', tonoAhora = '', vueltas = 0;
  function textos() {
    const t = tl.time(); let k = 1; while (k < RELOJ.length - 1 && t > RELOJ[k][0]) k++; const [a, x] = RELOJ[k - 1], [b, y] = RELOJ[k], min = Math.round(x + (y - x) * lim((t - a) / (b - a), 0, 1)), e = ETAPAS.reduce((r, q) => (t >= q[0] ? q[1] : r), ''), osc = !!claroEn(t), viva = t > 8.1 && t < 9.3, firma = [min, e, osc, E.ola > 0.12, E.ola > 0.62, t > 7.75, viva].join();   // viva: se puede tocar el selector de cafés
    if (firma === ultimo) return; ultimo = firma; elReloj.textContent = hhmm(min / 60); laEtapa.textContent = e; pieE.dataset.tono = osc || (E.ola > 0.12 && !MA.olaClara) ? 'claro' : ''; gsap.to(pieE, { autoAlpha: t > 7.75 ? 0 : 1, duration: 0.3, overwrite: true }); $('.elegir').classList.toggle('viva', viva); tonoBarra();
  }
  tonoBarra = () => { // la barra toma el color de lo que tiene atrás
    let c = '', tono = 'oscuro', enElDia = false; const y = barra.offsetHeight * 0.6, gotas = $('.chorreado').getBoundingClientRect().height + barra.offsetHeight * 0.25; for (const s of $$('main > section, footer')) { const r = s.getBoundingClientRect(), baja = s.id === 'casa' || s.id === 'dia' ? gotas : 0; if (r.top + (s.id === 'dia' ? baja : 0) <= y && r.bottom + (s.id === 'casa' ? baja : 0) > y) { c = { casa: 'osc', carta: r.top < -8 ? 'papel' : 'lona', especiales: 'barro', visita: 'papel' }[s.id] || (s.tagName === 'FOOTER' ? 'osc' : ''); enElDia = s.id === 'dia'; tono = s.id === 'viaje' ? (E && (E.ola > 0.80 ? !MA.olaClara : claroEn(tl.time(), MA.tonosBarra || MA.tonos)) ? 'claro' : 'oscuro') : s.id === 'dia' ? (html.dataset.noche ? 'claro' : 'oscuro') : s.dataset.tono; } }
    const suya = enElDia ? TX.menu : ''; if (c + tono + suya !== tonoAhora) { tonoAhora = c + tono + suya; barra.className = 'barra ' + c; barra.dataset.tono = tono; barra.style.color = suya; }
  };

  /* ---- dibujar ---- */
  // calidad: si va lento baja la resolución; si bajarla no ayuda (batería baja, pantalla lenta), la vuelve a subir y no toca más
  let T = [], antes = 0, previo = null, fija = false;
  function vigilar(dt) { if (fija || dt > 180) return; T.push(dt); if (T.length < 40) return; const m = T.sort((a, b) => a - b)[20]; T = []; if (previo) { if (m > previo.m * 0.86) { dpr = previo.dpr; fija = true; medir(); acomodar(); return; } previo = null; } if (m > 23 && dpr > 1) { previo = { m, dpr }; dpr = Math.max(1, dpr * 0.78); medir(); acomodar(); } else if (m <= 23) { if (++vigilar.ok > 6) fija = true; } } vigilar.ok = 0;
  function cuadro(t) {
    if (document.hidden) return; if (++vueltas % 8 === 0) tonoBarra(); const viaje = $('#casa').getBoundingClientRect().top > 0, dia = !viaje && $('#carta').getBoundingClientRect().top > 0 && $('#casa').getBoundingClientRect().bottom < innerHeight + 260;
    const m = viaje ? 'viaje' : dia ? 'dia' : ''; if (m !== modo) { modo = m; enDia = m === 'dia'; escenario.style.visibility = m ? '' : 'hidden'; gsap.set('.momento', { autoAlpha: enDia ? 1 : 0 }); gsap.set('.cielo .cd', { opacity: enDia ? 1 : 0 }); escenario.classList.toggle('de-dia', enDia); if (enDia) { gsap.set('.lema', { opacity: 0 }); } else gsap.set('.lema', { opacity: 1 }); poner(S.h); }
    if (viaje) textos(); if (!m) return; esc.pintar(enDia ? D : E, t);
    vigilar((t - antes) * 1000); antes = t;
  }

  /* ---- entrada: el sol crece y el grano sale como el sol ---- */
  function entrar() {
    gsap.ticker.remove(tic); const l = $$('.lema:first-child .l'), directo = location.hash && $(location.hash);
    ScrollTrigger.refresh(); secciones(); tonoBarra(); gsap.fromTo(E, { gy: -4.4, gry: -150 * LA }, { gy: 0, gry: -14 * LA, duration: 1.9, ease: 'power3.out', delay: 0.35 });
    l.forEach((x) => gsap.set(x, { y: x.offsetHeight * 1.2 })); gsap.from('.barra', { yPercent: -110, duration: 0.9, ease: 'power3.out', delay: 1.1 }); gsap.fromTo('.notas', { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 1.5 }); gsap.from('.pie-escena > *', { y: 60, duration: 0.8, ease: 'power3.out', delay: 1.4 });
    const R = Math.hypot(innerWidth, innerHeight) / carga.querySelector('.carga-sol').getBoundingClientRect().width * (MA.crece || 2.3); gsap.timeline().to('.carga-hora', { opacity: 0, duration: 0.25 }).to('.carga-tierra', { yPercent: 105, duration: 0.8, ease: 'power3.in' }, 0).to('.carga-sol', { scale: R, fill: MA.entrada, backgroundColor: MA.entrada, duration: 0.95, ease: 'power3.in' }, 0).to(carga, { opacity: 0, duration: 0.5, ease: 'none' }, 0.92).set(carga, { display: 'none' })
      .to(l, { y: 0, duration: 1.1, stagger: 0.05, ease: 'power4.out' }, 0.95).add(() => { html.classList.remove('cargando'); lenis.start(); ScrollTrigger.refresh(); if (directo) irA(directo.getBoundingClientRect().top + scrollY, true); }, 1.25);
  }

  /* ---- lo que se mueve en las secciones ---- */
  function secciones() {
    const c = $('.cuento'), t = c.textContent; c.setAttribute('aria-label', t); c.replaceChildren(...t.split(' ').flatMap((w) => { const s = crear('span', '', w); s.setAttribute('aria-hidden', 'true'); return [s, ' ']; }));
    gsap.fromTo('.cuento span', { '--o': 0.16 }, { '--o': 1, stagger: 0.12, duration: 0.5, ease: 'none', scrollTrigger: { trigger: c, start: 'top 78%', end: 'bottom 46%', scrub: 0.4 } });
    if (MA.banda !== 'fija') gsap.fromTo('.chorreado', { scaleY: 0.12 }, { scaleY: 1.25, ease: 'none', scrollTrigger: { trigger: '.chorreado', start: 'top bottom', end: 'top top', scrub: 0.5 } });
    gsap.fromTo('.corre span', { x: () => innerWidth * 0.55 }, { x: () => -Math.max(0, $('.corre span').offsetWidth - innerWidth) , ease: 'none', scrollTrigger: { trigger: '#visita', start: 'top 92%', end: () => '+=' + innerHeight * 1.25, scrub: 0.6, invalidateOnRefresh: true } });
    // esconder: deja una línea lista para dibujarse, sin que asome el puntito del comienzo
    const esconder = (r) => { const l = r.getTotalLength(); gsap.set(r, { strokeDasharray: `${l + 1} ${l + 60}`, strokeDashoffset: l + 22 }); };
    if (MA.especial) MA.especial({ gsap, ScrollTrigger, $, $$, crear, lim, tactil, esconder });                          // la sección propia de este café, en marca.js
    gsap.from('.mapa .aparece', { opacity: 0, duration: 0.6, stagger: 0.12, scrollTrigger: { trigger: '.mapa', start: 'top 80%' } }); gsap.from('.punto > *', { scale: 0, transformOrigin: '50% 50%', duration: 0.8, delay: 0.7, stagger: 0.1, ease: 'back.out(2)', scrollTrigger: { trigger: '.mapa', start: 'top 80%' } });
    // el día avanza al bajar: de 8 a 21, con el mismo tramo de scroll para cada momento. Si arrastran el solcito, la página va sola hasta esa hora
    const n = CORTES.length - 1, dia = gsap.timeline({ paused: true, onUpdate: () => poner(S.h) }); for (let i = 0; i < n; i++) dia.fromTo(S, { h: CORTES[i] }, { h: CORTES[i + 1], duration: 1, ease: 'none', immediateRender: false });
    const tramo = ScrollTrigger.create({ trigger: '#dia', start: 'top top', endTrigger: '#carta', end: 'top bottom+=15%', scrub: tactil ? 0.4 : 0.6, animation: dia });
    sol.addEventListener('input', () => { const h = +sol.value, i = lim(CORTES.findIndex((c) => h <= c), 1, n); mano = performance.now() + 900; irA(tramo.start + (tramo.end - tramo.start) * (i - 1 + (h - CORTES[i - 1]) / (CORTES[i] - CORTES[i - 1])) / n, true); });
  }

  let anchoAntes = innerWidth, altoAntes = innerHeight; addEventListener('resize', () => { const w = innerWidth, h = innerHeight; if (!esc || (w === anchoAntes && Math.abs(h - altoAntes) < 140)) return; anchoAntes = w; altoAntes = h; medir(); acomodar(); if (listo) { construir(); ScrollTrigger.refresh(); poner(S.h); } });
  if (!tactil) addEventListener('pointermove', (e) => { if (esc) { esc.puntero.x = (e.clientX / innerWidth) * 2 - 1; esc.puntero.y = (e.clientY / innerHeight) * 2 - 1; } }, { passive: true });
})();
