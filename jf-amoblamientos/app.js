(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, raiz = document.documentElement;
  raiz.classList.toggle('quieta', quieto);
  const lim = (v, a, b) => Math.min(Math.max(v, a), b), suave = t => t * t * (3 - 2 * t);
  const fijar = () => { raiz.classList.add('fija'); raiz.classList.remove('abre'); };   // sin 3D quedan las fotos

  /* ---------- barra ---------- */
  const barra = $('.barra'), portada = $('.portada'); let antes = scrollY;
  const verBarra = () => {
    const y = scrollY;
    barra.classList.toggle('solida', y > portada.offsetHeight - 90);
    if (y < innerHeight * .4) barra.classList.remove('guardada');
    else if (Math.abs(y - antes) > 6) barra.classList.toggle('guardada', y > antes);
    if (Math.abs(y - antes) > 6) antes = y;
  };
  addEventListener('scroll', verBarra, { passive: true }); verBarra();
  barra.addEventListener('focusin', () => barra.classList.remove('guardada'));

  /* ---------- muebles en 3D ----------
     x, y: cuanto se mueve quien mira. av: cuanto se acerca al bajar.
     orden: que se abre al bajar, de a pasos; cada pieza es [numero, cuanto].
     tope: puertas que abren un poco menos, para que no se corten contra el borde del marco. */
  const ESCENAS = {
    roble: { vidrio: 2.2, x: .34, y: .13, av: .42, foco: a => [a < 1.2 ? .38 : .5, .5], pista: [[1, .55], [4, .6], [7, .4]],
      orden: [[[0, 1], [1, 1]], [[6, 1], [5, .7], [4, .4]], [[7, 1], [8, 1]], [[11, 1], [12, 1]], [[2, .5]], [[13, 1]]] },
    isla: { vidrio: 2.5, x: .34, y: .13, av: .3, foco: a => a > 1 ? [.5, .6] : [.55, .5], pista: [[8, .55], [6, .45], [13, .6]],
      orden: [[[13, .85], [12, .4]], [[7, 1], [8, 1]], [[16, .9], [15, .4]], [[5, 1], [6, 1]], [[2, 1], [3, 1], [4, 1]], [[0, 1], [1, 1]]] },
    gris: { vidrio: 1.7, x: .2, y: .1, av: .16, borde: .03, zoom: a => a < .9 ? 1.08 : 1.24, foco: a => [.515, a < .9 ? .5 : .506],
      orden: [[[10, .9], [9, .65], [8, .4]], [[6, .86], [7, .86]], [[0, 1]], [[2, 1], [3, 1]], [[5, .86]]] },
    tele: { vidrio: 2.2, x: .3, y: .12, av: .2, borde: .02, zoom: a => a > 1.1 ? 1.35 : 1.24, foco: [.49, .595], tope: { 0: .8, 2: .72, 7: .8, 9: .74 },
      orden: [[[12, 1], [11, .66], [10, .33]], [[2, 1], [3, 1]], [[4, 1], [5, 1]], [[8, 1], [9, 1]], [[0, 1], [1, 1]]] },
    crist: { vidrio: 1.9, x: .22, y: .1, av: .16, borde: .02, zoom: 1.2, foco: [.5, .55], tope: { 2: .75, 6: .75, 10: .75, 14: .75 },
      orden: [[[5, 1], [6, 1]], [[8, 1], [7, .5]], [[2, 1], [3, 1]], [[13, 1], [14, 1]], [[1, 1], [0, 1]]] },
    vani: { vidrio: 1.1, x: .12, y: .08, av: .06, borde: 0, zoom: 1.36, foco: [.5, .6], tope: { 0: .93, 2: .9 }, orden: [[[0, 1], [1, 1]], [[2, 1]]] },
    tirad: { vidrio: 1.5, x: .16, y: .08, av: .1, borde: 0, zoom: 1.05, foco: [.47, .5], tope: { 0: .68, 1: .9, 2: .72 }, orden: [[[0, 1], [1, 1]], [[2, 1]]] }
  };

  /* "mira" es donde esta quien mira: x a los costados, y arriba y abajo, z cerca o lejos.
     La mueven el mouse, la inclinacion del celular o la cabeza, segun lo que haya. */
  const mira = { x: 0, y: 0, z: 0 }, g = [0, 0, 0]; let ultimo = -1e9, fuente = '', tirando = null;
  const mover = (x, y, z, f) => { mira.x = lim(x, -1, 1); mira.y = lim(y, -1, 1); mira.z = lim(z, -1, 1); ultimo = performance.now(); fuente = f; pedir(); };
  const parado = matchMedia('(max-aspect-ratio: 1/1)'), ventanas = [];

  function montar(caja) {
    const nombres = caja.dataset.ventana.split(' '), esPortada = portada.contains(caja), boton = $(`[data-todo="${caja.id}"]`);
    const v = { caja, esPortada, texto: esPortada ? $('.portada-texto') : null, boton, visible: false, nombre: '', memoria: {}, auto: [], baja: -1 };
    v.soltar = () => {   // libera la placa de video y recuerda como quedo cada puerta
      if (v.motor) { v.memoria[v.nombre] = v.motor.piezas.map(o => [o.mano, o.t]); v.motor.gl.getExtension('WEBGL_lose_context')?.loseContext(); v.motor = null; }
      if (v.nombre) { const c = $('canvas', caja); c.replaceWith(c.cloneNode()); }
      v.nombre = ''; caja.classList.remove('viva');
    };
    v.traer = async () => {
      const nombre = nombres.at(parado.matches ? -1 : 0); if (nombre === v.nombre) return;
      v.soltar(); v.nombre = nombre;
      const e = ESCENAS[nombre], ancho = caja.offsetWidth * Math.min(devicePixelRatio || 1, 2);
      try {
        const m = new Ventana($('canvas', caja), { base: 'ventanas/' + nombre, vidrio: e.vidrio, zoom: e.zoom, foco: e.foco, borde: e.borde, chica: !esPortada && ancho < 900 });
        await m.cargar();
        if (v.nombre !== nombre || !m.c.isConnected) { m.gl.getExtension('WEBGL_lose_context')?.loseContext(); return; }
        for (const i in e.tope) m.piezas[i].max *= e.tope[i];
        m.piezas.forEach((o, i) => { const u = v.memoria[nombre]?.[i]; o.mano = u ? u[0] : null; o.t = u ? u[1] : 0; });
        v.motor = m; v.escena = e; v.nace ??= performance.now(); v.sucia = true; v.baja = -1; v.auto = []; caja.classList.add('viva'); pedir();
      } catch (_) { v.motor = null; if (esPortada) fijar(); }
    };
    const ver = (f, margen) => new IntersectionObserver(es => f(es.at(-1).isIntersecting), { rootMargin: margen + ' 0px' }).observe(caja);
    ver(si => { if (si) v.traer(); }, '80%'); ver(si => { v.visible = si; pedir(); }, '4%'); ver(si => { if (!si && v.nombre) v.soltar(); }, '260%');
    new ResizeObserver(() => { if (v.motor) { v.motor.medir(); v.sucia = true; pedir(); } }).observe(caja);
    if (nombres[1]) parado.addEventListener('change', () => { if (v.nombre) v.traer(); });
    boton?.addEventListener('click', () => { if (!v.motor) return; v.tocada = true; const a = v.hay ? 0 : 1; v.motor.piezas.forEach((o, i) => setTimeout(() => { o.mano = a; pedir(); }, quieto ? 0 : i * 45)); });
    tocar(v); ventanas.push(v);
  }

  /* tocar abre o cierra; arrastrar lleva la puerta o el cajon con la mano */
  function tocar(v) {
    const { caja } = v, punto = e => { const r = caja.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }; let a = null;
    caja.addEventListener('pointerdown', e => {
      if (e.button || !v.motor) return; const b = v.motor.bajo(...punto(e));
      a = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, b, l: b?.en === 'frente' && v.motor.local(b.pieza, b.p), mira: mira.x, raton: e.pointerType === 'mouse' };
    });
    caja.addEventListener('pointermove', e => {
      if (!a) { if (e.pointerType === 'mouse') { v.puntero = punto(e); pedir(); } return; }
      if (e.pointerId !== a.id || !v.motor) return;
      if (!a.mov) { if (Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < 6) return; a.mov = true; if (a.l || !a.raton) { caja.setPointerCapture(a.id); } if (a.l) { tirando = a.b.pieza; v.tocada = true; caja.classList.add('tira'); } }
      const m = v.motor, r = caja.getBoundingClientRect(), dx = e.clientX - a.x, dy = e.clientY - a.y; a.x = e.clientX; a.y = e.clientY;
      if (a.l) {   // la pieza abre en proporcion a lo que falta recorrer en pantalla
        const o = a.b.pieza, [rx, ry] = a.rec ??= m.recorrido(o, a.l), gx = rx * r.width, gy = ry * r.height;
        const n = Math.hypot(gx, gy) || 1; o.mano = o.t = lim(o.t + (dx * gx + dy * gy) / (n * Math.max(n, 100)), 0, 1); o.v = 0; v.sucia = true; pedir();
      } else if (!a.raton && fuente !== 'cabeza') mover(a.mira - (e.clientX - a.x0) / innerWidth * 2.4, mira.y, 0, 'dedo');
    });
    const fin = e => {
      if (!a) return; const { b, mov, l } = a; a = null; tirando = null; caja.classList.remove('tira');
      if (e.type === 'pointercancel') { if (mov && l) cerca(b.pieza); return; }
      if (mov) { if (l) cerca(b.pieza); return; }
      if (b) { v.tocada = true; b.pieza.mano = b.en === 'hueco' || b.pieza.meta > .5 ? 0 : 1; pedir(); }
    };
    const cerca = o => { if (o.t < .14) o.mano = 0; else if (o.t > .9) o.mano = 1; pedir(); };   // cierre suave: al final va sola
    caja.addEventListener('pointerup', fin); caja.addEventListener('pointercancel', fin);
    caja.addEventListener('pointerleave', () => { v.puntero = null; v.sobre = null; caja.classList.remove('sobre'); pedir(); });
  }

  function paso(v, t, dt, alto) {
    const m = v.motor, e = v.escena, r = v.caja.getBoundingClientRect(), c = (r.top + r.height / 2) / alto - .5;   // c: -.5 arriba, .5 abajo
    let baja, av;
    if (v.esPortada) {
      const largo = portada.offsetHeight - r.height, y = -portada.getBoundingClientRect().top; baja = largo > 1 ? lim(y / largo, 0, 1) : 0; av = baja * e.av;
      const op = lim(1 - (y / alto - .06) * 2.4, 0, 1); if (op !== v.op) { v.op = op; v.texto.style.opacity = raiz.classList.contains('abre') ? op : ''; v.texto.style.visibility = op ? '' : 'hidden'; }
    } else { baja = lim((.34 - c) / .4, 0, 1); av = lim(-c, -.5, .5) * e.av; }
    const q = quieto ? 0 : Math.pow(1 - lim((t - v.nace) / 2000, 0, 1), 3);   // al entrar, un paso desde el costado
    const ojo = quieto ? [0, 0, 0] : [lim(g[0] - .9 * q, -1.25, 1.25) * e.x, lim(g[1] - (v.esPortada ? 0 : c * .9), -1.1, 1.1) * e.y, g[2] * .5]; av = quieto ? 0 : av + .4 * q * e.av;
    if (!quieto && baja !== v.baja) {
      v.baja = baja; const n = e.orden.length;
      e.orden.forEach((ps, k) => { const w = suave(lim((baja - k / n * .7) / .36, 0, 1)); for (const [i, h] of ps) v.auto[i] = w * h; });
    }
    if (v.puntero && !tirando) { const b = m.bajo(...v.puntero); v.sobre = b?.en === 'frente' ? b.pieza : null; v.caja.classList.toggle('sobre', !!b); }
    // si nadie toca nada, cada tanto se asoman tres piezas para que se vea que abren
    const s = (t - v.nace - 2600) / 1000, avisa = e.pista && v.esPortada && !quieto && !v.tocada && baja < .02 && s > 0 && s < 34;
    for (const o of m.piezas) { o.meta = o.mano ?? v.auto[o.i] ?? 0; o.asoma = v.sobre === o && !quieto ? .07 : 0; }
    if (avisa) e.pista.forEach(([i, h], k) => { m.piezas[i].asoma = h * Math.sin(Math.PI * lim((s % 11 - k * .5) / 2.3, 0, 1)); });
    let vive = false; if (quieto) for (const o of m.piezas) { if (o.t !== o.meta) { o.t = o.meta; vive = true; } } else vive = m.mover(dt);
    const cambio = Math.abs(ojo[0] - m.ojo[0]) + Math.abs(ojo[1] - m.ojo[1]) + Math.abs(ojo[2] - m.ojo[2]) + Math.abs(av - m.avance);
    if (vive || v.sucia || cambio > 1e-5) { m.ojo = ojo; m.avance = av; m.dibujar(); v.sucia = false; }
    const hay = m.piezas.some(o => o.meta > .3); if (hay !== v.hay) { v.hay = hay; if (v.boton) v.boton.textContent = hay ? 'Cerrar todo' : 'Abrir todo'; }
    return vive;
  }

  /* ---------- fotos: se corren dentro del marco al bajar y al mover el mouse o el celular ---------- */
  const fotos = $$('figure a').map(a => ({ a, img: $('img', a), x: a.dataset.mov === 'x', foco: (a.dataset.foco || '50 50').split(' ').map(n => n / 100), visible: false }));
  const encajar = f => {
    const W = f.a.clientWidth, H = f.a.clientHeight, w = +f.img.getAttribute('width'), h = +f.img.getAttribute('height'); if (!W || !H) return;
    const s = Math.max(W * (f.x ? 1.16 : 1.05) / w, H * (f.x ? 1.05 : 1.16) / h); f.ox = w * s - W; f.oy = h * s - H; f.ax = Math.min(f.ox, W * .3); f.ay = Math.min(f.oy, H * .28);
    f.img.style.width = w * s + 'px'; f.img.style.height = h * s + 'px'; f.h = H;
  };
  const correrFoto = (f, alto) => {
    const c = lim((f.a.getBoundingClientRect().top + f.h / 2) / alto - .5, -.6, .6), k = quieto ? 0 : 1;
    const x = lim(-f.ox * f.foco[0] + k * (f.x ? c * f.ax * .84 : 0) + k * g[0] * Math.min(f.ax, 60) * .4, -f.ox, 0), y = lim(-f.oy * f.foco[1] - k * (f.x ? 0 : c * f.ay * .84) + k * g[1] * Math.min(f.ay, 40) * .3, -f.oy, 0);
    f.img.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
  };
  for (const f of fotos) {
    new ResizeObserver(() => { encajar(f); correrFoto(f, innerHeight); }).observe(f.a);
    new IntersectionObserver(es => { f.visible = es.at(-1).isIntersecting; pedir(); }, { rootMargin: '6% 0px' }).observe(f.a);
  }

  /* ---------- un solo reloj para todo ---------- */
  let pedido = 0, previo = 0;
  function pedir() { if (!pedido) pedido = requestAnimationFrame(cuadro); }
  function cuadro(t) {
    pedido = 0; const dt = Math.min((t - previo) / 1000 || .016, .05), alto = innerHeight; previo = t; let sigue = false;
    let x = mira.x, y = mira.y;
    if (fuente !== 'cabeza') { const r = lim((t - ultimo - 2500) / 2000, 0, 1); x = x * (1 - r) + Math.sin(t / 2600) * .55 * r; y = y * (1 - r) + Math.sin(t / 3700) * .3 * r; }   // si nadie mueve nada, se hamaca apenas
    const k = quieto ? 0 : 1 - Math.exp(-dt * (fuente === 'cabeza' ? 11 : 7)); g[0] += (x - g[0]) * k; g[1] += (y - g[1]) * k; g[2] += (mira.z - g[2]) * k;
    for (const v of ventanas) if (v.visible && v.motor) { if (paso(v, t, dt, alto) || !quieto) sigue = true; }
    if (!quieto) for (const f of fotos) if (f.visible) { correrFoto(f, alto); sigue = true; }
    if (sigue) pedir();
  }
  if (!window.WebGL2RenderingContext) fijar();
  $$('[data-ventana]').forEach(montar);

  // mouse
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || fuente === 'cabeza' || tirando) return;
    mover((e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2, 0, 'mouse');
  }, { passive: true });

  // inclinacion del celular: el centro se acomoda solo a como lo tenga la persona
  let g0 = null;
  const inclinar = e => {
    if (e.gamma == null || tirando || fuente === 'cabeza' || (fuente === 'dedo' && performance.now() - ultimo < 1200)) return;
    const a = (screen.orientation?.angle ?? window.orientation ?? 0), ac = a === 90, an = a === 270 || a === -90;
    let gx = ac ? e.beta : an ? -e.beta : e.gamma, gy = ac ? -e.gamma : an ? e.gamma : e.beta;
    if (!g0) g0 = [gx, gy];
    if (Math.abs(gx - g0[0]) > 70 || Math.abs(gy - g0[1]) > 70) g0 = [gx, gy];
    g0[0] += (gx - g0[0]) * .006; g0[1] += (gy - g0[1]) * .012;
    mover(-(gx - g0[0]) / 17, -(gy - g0[1]) / 17, 0, 'celu');
  };
  const botonInc = $('[data-inclinar]');
  if (!quieto && matchMedia('(hover: none)').matches && 'DeviceOrientationEvent' in window) {
    let llega = false;
    const oir = e => { if (e.gamma != null) { llega = true; botonInc.hidden = true; } inclinar(e); };
    addEventListener('deviceorientation', oir);
    // iPhone: hay que pedir permiso con un toque
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      setTimeout(() => { botonInc.hidden = llega; }, 900);
      botonInc.addEventListener('click', async () => { try { await DeviceOrientationEvent.requestPermission(); } catch (_) {} removeEventListener('deviceorientation', oir); addEventListener('deviceorientation', oir); botonInc.hidden = true; });
    }
  }

  /* ---------- la cabeza, con la camara ----------
     Todo pasa en el navegador: la imagen no se guarda ni se manda. */
  const botonCab = $('[data-cabeza]'), aviso = $('[data-aviso]'); let cam = null;
  if (!quieto && window.isSecureContext && navigator.mediaDevices?.getUserMedia && window.WebAssembly) botonCab.hidden = false;
  const guion = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  function apagar(texto = '') {
    if (cam) { cam.viva = false; cam.flujo?.getTracks().forEach(t => t.stop()); cam = null; }
    fuente = ''; ultimo = performance.now() - 2500; mira.z = 0; botonCab.textContent = 'Mirar moviendo la cabeza'; aviso.textContent = texto;
  }
  async function prender() {
    const yo = cam = { viva: true }; botonCab.textContent = 'Apagar la cámara';
    aviso.textContent = 'Permití la cámara. La imagen no se graba ni sale de tu pantalla.';
    try {
      yo.flujo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      if (!yo.viva) return yo.flujo.getTracks().forEach(t => t.stop());
      aviso.textContent = 'Buscando tu cara. La imagen no se graba ni sale de tu pantalla.';
      const video = document.createElement('video'); video.muted = true; video.playsInline = true; video.srcObject = yo.flujo; await video.play();
      if (!window.FaceDetection) await guion('librerias/cara/face_detection.js');
      const det = new FaceDetection({ locateFile: f => 'librerias/cara/' + f });
      det.setOptions({ model: 'short', minDetectionConfidence: .5, selfieMode: false });
      let c0 = null, s = null, visto = false;
      det.onResults(r => {
        const b = r.detections?.[0]?.boundingBox; if (!b || !yo.viva) return;
        const p = [b.xCenter, b.yCenter, b.width]; s = s ? s.map((v, i) => v + (p[i] - v) * .45) : p; c0 ??= [.5, s[1], s[2]];
        mover((c0[0] - s[0]) * 3.4, (s[1] - c0[1]) * 3.6, (s[2] / c0[2] - 1) * 1.3, 'cabeza');
        if (!visto) { visto = true; aviso.textContent = 'Listo. Movete a los costados, o acercate, y la cocina cambia con vos.'; }
      });
      const paso = async () => {
        if (!yo.viva) { det.close?.(); return; }
        if (video.readyState >= 2 && !document.hidden) await det.send({ image: video });
        setTimeout(paso, 24);
      };
      await paso();
    } catch (e) {
      if (yo.viva) apagar(e && (e.name === 'NotAllowedError' || e.name === 'NotFoundError') ? 'Sin cámara no hay problema: seguí mirando como antes.' : 'No se pudo usar la cámara en este navegador.');
    }
  }
  botonCab.addEventListener('click', () => cam ? apagar() : prender());
  addEventListener('pagehide', () => cam && apagar());

  /* ---------- placard corredizo: las puertas corren solas al bajar; si las tocan, mandan ellos ---------- */
  for (const pl of $$('[data-placard]')) {   // data-placard: hasta donde corre cada hoja, en % de su ancho; data-abre: la que corre sola
    const hueco = $('.hueco', pl), [mi, md] = pl.dataset.placard.split(' ').map(Number), P = { i: { n: $('.izquierda', pl), max: mi, x: 0 }, d: { n: $('.derecha', pl), max: md, x: 0 } }, sola = P[pl.dataset.abre || 'i'];
    let tocado = false;
    const poner = (p, x) => { p.x = lim(x, Math.min(0, p.max), Math.max(0, p.max)); p.n.style.setProperty('--x', p.x.toFixed(2)); p.n.setAttribute('aria-pressed', Math.abs(p.x) > Math.abs(p.max) / 2); };
    const correr = (p, x) => {
      const de = p.x, t0 = performance.now(), dur = quieto ? 1 : 650; cancelAnimationFrame(p.r);
      const f = t => { const n = lim((t - t0) / dur, 0, 1); poner(p, de + (x - de) * (1 - Math.pow(1 - n, 3))); if (n < 1) p.r = requestAnimationFrame(f); }; p.r = requestAnimationFrame(f);
    };
    const conScroll = () => {
      if (tocado) return; const r = pl.getBoundingClientRect(), h = innerHeight;
      if (r.bottom < 0 || r.top > h) return;
      poner(sola, sola.max * suave(lim((h * .8 - (r.top + r.height / 2)) / (h * .42), 0, 1)));
    };
    if (!quieto) { addEventListener('scroll', conScroll, { passive: true }); conScroll(); }
    for (const p of Object.values(P)) {
      let ini = null;
      p.n.addEventListener('pointerdown', e => { if (e.button) return; ini = { cx: e.clientX, x: p.x, w: p.n.offsetWidth, mov: false }; cancelAnimationFrame(p.r); p.n.setPointerCapture(e.pointerId); });
      p.n.addEventListener('pointermove', e => { if (!ini) return; const d = e.clientX - ini.cx; if (Math.abs(d) > 5) { ini.mov = true; tocado = true; } if (ini.mov) poner(p, ini.x + d / ini.w * 100); });
      const fin = () => { if (!ini) return; p.arrastro = ini.mov; if (ini.mov) { const cerca = Math.abs(p.x) / Math.abs(p.max); if (cerca < .12) correr(p, 0); else if (cerca > .88) correr(p, p.max); } ini = null; };
      p.n.addEventListener('pointerup', fin); p.n.addEventListener('pointercancel', fin);
      p.n.addEventListener('click', () => { if (p.arrastro) { p.arrastro = false; return; } tocado = true; correr(p, Math.abs(p.x) > Math.abs(p.max) / 2 ? 0 : p.max); });
    }
    // tocar el interior cierra la puerta de ese lado
    hueco.addEventListener('click', e => { if (e.target !== hueco) return; const r = hueco.getBoundingClientRect(); tocado = true; correr(e.clientX - r.left > r.width / 2 ? P.d : P.i, 0); });
  }

  /* ---------- video: se carga y anda solo cuando se ve ---------- */
  for (const v of $$('video[data-video]')) {
    if (quieto) { v.controls = true; v.src = v.dataset.video; continue; }
    new IntersectionObserver(([i]) => {
      if (i.isIntersecting) { if (!v.src) v.src = v.dataset.video; v.play().catch(() => { v.controls = true; }); } else v.pause();
    }, { threshold: .25 }).observe(v);
  }

  /* ---------- fotos en grande ---------- */
  const visor = $('.visor'), vImg = $('img', visor), vTxt = $('p', visor), grandes = $$('figure a'); let n = 0;
  const ver = i => { n = (i + grandes.length) % grandes.length; const a = grandes[n]; vImg.src = a.href; vImg.alt = $('img', a).alt; vTxt.textContent = $('figcaption', a.parentNode).textContent; };
  grandes.forEach((a, i) => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || !visor.showModal) return; e.preventDefault(); ver(i); visor.showModal(); raiz.style.overflow = 'hidden'; }));
  visor.addEventListener('close', () => { raiz.style.overflow = ''; vImg.removeAttribute('src'); });
  $('.visor-cerrar').onclick = () => visor.close(); $('.antes', visor).onclick = () => ver(n - 1); $('.despues', visor).onclick = () => ver(n + 1);
  visor.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ver(n - 1); if (e.key === 'ArrowRight') ver(n + 1); });
  let tx = null; visor.addEventListener('touchstart', e => tx = e.touches.length === 1 ? e.touches[0].clientX : null, { passive: true });
  visor.addEventListener('touchend', e => { if (tx == null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) { e.preventDefault(); ver(n + (d < 0 ? 1 : -1)); } tx = null; });

  /* ---------- pedido: la frase completa el mensaje de WhatsApp ---------- */
  const pedidoForm = $('[data-pedido]');
  if (pedidoForm) {
    const c = pedidoForm.elements, num = t => t.value.trim().replace('.', ','), enlaces = $$('[data-wsp]');
    const armar = () => {
      const a = num(c.ancho), h = num(c.alto), med = [a && `${a} metros de ancho`, h && `${h} ${a ? '' : 'metros '}de alto`].filter(Boolean).join(' por ');
      for (const l of enlaces) l.href = l.href.split('?')[0] + '?text=' + encodeURIComponent(`Hola ${l.dataset.wsp}, vi la página de JF Amoblamientos. Necesito ${c.que.value}${med ? ' de ' + med : ''}. ¿Me pasás un presupuesto?`);
    };
    // el ancho del menu acompaña a la palabra elegida
    const regla = document.createElement('span'); regla.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-weight:660'; c.que.after(regla);
    const ajustar = () => { regla.textContent = c.que.value; c.que.style.width = `calc(${Math.ceil(regla.getBoundingClientRect().width)}px + .8em)`; };
    pedidoForm.addEventListener('input', () => { armar(); ajustar(); }); pedidoForm.addEventListener('submit', e => e.preventDefault()); armar(); ajustar(); document.fonts?.ready.then(ajustar); addEventListener('resize', ajustar);
  }
})();
