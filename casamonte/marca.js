/* LO PROPIO DE CASAMONTE: contacto, letras, luz, taza, pan y el mantel para dibujar. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '5492915662907', instagram: 'casa.monte' },          // el WhatsApp es el de Casamonte Parque
  sinPrecios: true, botonPedir: 'Reservar por WhatsApp',

  letras: { fuente: '800 $ Grandstander, "Comic Sans MS", sans-serif', junta: 0.004, factor: 1, tope: 0.19, topeCompu: 0.46 },
  tonos: [0, 0, 1, 0, 0, 0], entrada: '#fff8ea',
  carga: [5.5, 7], reloj: [[0, 420], [0.9, 440], [2.9, 455], [4.6, 465], [6.75, 480], [8.4, 485]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'Pan'],
  luz: [1, 0.88, 0.70], ambiente: 0.74, pelicula: { grano: 1.02, porta: 0.81, inc: 25, incCompu: 17 },

  dia: {
    calor: 0.7, cierra: 'Casamonte cierra', noche: 19,
    cielos: [[8, '#fff3cf', '#f6cd74', '#e0a03b', '#fff6d6'], [10, '#fffbe9', '#fbe3a6', '#eebf62', '#fffae0'], [13, '#fffef8', '#d9f0ea', '#8fd2cb', '#fffdf0'], [16, '#fff8e2', '#cfe9df', '#6cc4be', '#fff6d2'], [18.5, '#ffdfa0', '#f0a653', '#c9583b', '#fff0c0'], [19.3, '#f3a565', '#8f4350', '#2c3a5c', '#ffdf9f'], [20, '#a85d5d', '#3a3f66', '#1a2440', '#ffdf9f'], [21, '#46507c', '#232f52', '#0e1528', '#ffdf9f']],
    palabra: [[0, '#28354f'], [19.15, '#fff3d6']], texto: [[0, '#1c263b'], [19.1, '#fff3d6']],
  },

  d3: {
    fuentes: ['800 100px Grandstander'], calor: 0.65, tinte: '#fffdf6', sombra: '#3a2f22', borroso: '#6b3a1e', mango: ['#7a3a1c', '#b8683a'],
    // azul cobalto por fuera, crema por dentro, sobre un plato mostaza
    taza: { forma: 'panzona', asa: 'redonda', A: '#1d4b93', R: '#183f7e', B: '#fbf4e2', M: '#0c1f42', mota: 0.24, aspero: 0.30, colorAsa: '#1d4b93' },
    plato: { A: '#e2a53a', R: '#c98a26', B: '#e2a53a', M: '#7a4c12', mota: 0.24, aspero: 0.32 },
    // puntitos blancos, como la nieve del logo
    pielTaza(x, K) { x.fillStyle = '#fbf4e2'; let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 74; i++) { const g = r() * 360 - 180, y = 0.34 + r() * 0.74; K.en(g, y, 0.014 + r() * 0.020, (c) => { c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); }); } },
    producto: { tipo: 'varios', variantes: [{ tipo: 'pan', escala: 0.80 }, { tipo: 'cookies', escala: 0.88, masa: ['#8a4a1c', '#d99f58'], trozos: ['#b3263f', '#8f4a1d', '#f0d9b0'] }] },
    suelto: { tipo: 'miga', colores: ['#d9a860', '#b87334', '#f1dfc0'], escala: 0.40, alto: 0.4 }, ola: { color: '#28354f', tonos: ['#f0a848', '#b5652a', '#4a3040'] },
  },

  /* el mantel: papel blanco y crayones. Se dibuja con el dedo o con el mouse */
  especial(h) { mantel(h); }, quieta(h) { mantel(h); },
};
function mantel({ $, $$, lim }) {
  const c = $('.papel-mantel'), x = c.getContext('2d'), caja = c.parentNode; let color = '#d2452d', viejo = null, usado = false;
  const medir = () => { const r = caja.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), antes = usado ? c.toDataURL() : null; c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = x.lineJoin = 'round'; if (antes) { const i = new Image(); i.onload = () => x.drawImage(i, 0, 0, r.width, r.height); i.src = antes; } };
  // trazo de crayón: muchas pasadas finitas que dejan ver el papel
  const trazo = (a, b, k = color) => { const l = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.round(l / 1.6)); x.fillStyle = k; for (let i = 0; i <= n; i++) { const t = i / n, px = a.x + (b.x - a.x) * t, py = a.y + (b.y - a.y) * t; for (let j = 0; j < 7; j++) { const g = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 5.4; x.globalAlpha = 0.24 + Math.random() * 0.4; x.fillRect(px + Math.cos(g) * r, py + Math.sin(g) * r, 1.7, 1.7); } } x.globalAlpha = 1; };
  const donde = (e) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  // con el dedo se dibuja recién después de elegir un crayón o de dar un toque en el papel: así, si solo se pasa de largo, la página baja normal
  let activo = false; const activar = (si) => { activo = si; c.style.touchAction = si ? 'none' : ''; }, punto = (e) => { if (!usado) { usado = true; caja.classList.add('usado'); } viejo = donde(e); trazo(viejo, viejo); };
  c.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && !activo) return; e.preventDefault(); c.setPointerCapture(e.pointerId); punto(e); });
  c.addEventListener('click', (e) => { if (activo || e.pointerType !== 'touch') return; activar(true); punto(e); viejo = null; });
  if (window.IntersectionObserver) new IntersectionObserver(([v]) => { if (!v.isIntersecting) activar(false); }).observe(c);
  c.addEventListener('pointermove', (e) => { if (!viejo) return; for (const q of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) { const p = donde(q); trazo(viejo, p); viejo = p; } });
  ['pointerup', 'pointercancel'].forEach((t) => c.addEventListener(t, () => { viejo = null; }));
  const B = $$('.crayones button'); B.forEach((b) => b.addEventListener('click', () => { activar(true); color = b.dataset.color; B.forEach((o) => o.setAttribute('aria-pressed', o === b)); }));
  $('.borrar').addEventListener('click', () => { x.clearRect(0, 0, c.width, c.height); usado = false; caja.classList.remove('usado'); });
  medir(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; medir(); } });
}
